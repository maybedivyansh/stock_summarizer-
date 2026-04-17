import os
import json
from google import genai
from google.genai import types

def analyze_and_strategize(ticker: str, risk_profile: str, raw_data: str) -> dict:
    """
    Pass the yfinance data to Gemini to act as a financial analyst.
    Returns a dictionary with 'sentiment_score' and 'report'.
    """
    # Configure custom retry policy for handling high demand (503s) and rate limits (429s)
    retry_options = types.HttpRetryOptions(
        attempts=5,            # Total attempts (original + 4 retries)
        initial_delay=1.0,     # Start with 1s delay
        max_delay=60.0,        # Max delay of 60s
        exp_base=2.0,          # Exponential backoff multiplier
        jitter=1.0,            # Add randomness to prevent thundering herd
        http_status_codes=[429, 500, 502, 503, 504]
    )

    client = genai.Client(
        http_options=types.HttpOptions(retry_options=retry_options)
    )
    
    prompt = f"""
You are an expert financial analyst. Analyze the following raw market data for {ticker.upper()}.
Risk Profile: {risk_profile}

Raw Data:
{raw_data}

Task:
1. Determine an overall sentiment score (0-100) where >50 is bullish and <50 is bearish.
2. Output a precise, 2-paragraph investment brief tailored strictly to the {risk_profile} risk tolerance.

Return the result STRICTLY as a JSON object with the following schema:
{{
  "sentiment_score": 75,
  "report": "First paragraph.\\n\\nSecond paragraph."
}}
Do not include markdown blocks like ```json ... ```, just output raw JSON text directly.
"""

    try:
        # Switching to gemini-3-flash-preview as per project availability and settings
        response = client.models.generate_content(
            model='gemini-3-flash-preview',
            contents=prompt,
            config=types.GenerateContentConfig(
                temperature=0.4,
            ),
        )
        
        raw_text = response.text.replace("```json", "").replace("```", "").strip()
        data = json.loads(raw_text)
        return {
            "success": True,
            "sentiment_score": int(data.get("sentiment_score", 50)),
            "report": data.get("report", "Report generation failed.")
        }
    except Exception as e:
        error_msg = str(e)
        print(f"Gemini API Error for {ticker}:", error_msg)
        
        friendly_error = "Unable to generate report due to temporary AI service unavailability (High Demand)."
        if "429" in error_msg or "RESOURCE_EXHAUSTED" in error_msg:
            friendly_error = "AI Quota exceeded for this model. Please try again in a few minutes or verify your API key limits."
        elif "503" in error_msg:
            friendly_error = "AI Service is temporarily overloaded (503). Retries were exhausted. Please try again shortly."

        return {
            "success": False,
            "sentiment_score": 50,
            "report": f"{friendly_error} Details: {error_msg[:100]}..."
        }



