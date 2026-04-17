import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from dotenv import load_dotenv
import uvicorn

load_dotenv()

from services.yfinance_data import fetch_market_data
from services.gemini_engine import analyze_and_strategize
from services.edge_tts_service import generate_voiceover

app = FastAPI(title="NLP Financial Advisor")

# Ensure static dir exists
os.makedirs("static/audio", exist_ok=True)
app.mount("/static", StaticFiles(directory="static"), name="static")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class AnalyzeRequest(BaseModel):
    ticker: str
    risk_profile: str

@app.get("/")
def read_root():
    return {"status": "ok"}

@app.post("/api/analyze")
async def analyze(req: AnalyzeRequest):
    ticker = req.ticker.upper()
    risk = req.risk_profile.lower()
    
    mp3_path = f"static/audio/{ticker}_{risk}.mp3"
    txt_path = f"static/audio/{ticker}_{risk}.txt"
    
    try:
        # 1. Check Local File System Cache
        if os.path.exists(mp3_path) and os.path.exists(txt_path):
            print(f"Cache Hit: Loading from local files for {ticker} ({risk})")
            
            with open(txt_path, "r", encoding="utf-8") as f:
                content = f.read().split("\n", 1)
                sentiment_score = int(content[0]) if content[0].isdigit() else 50
                report_text = content[1].strip() if len(content) > 1 else "Error reading report text"

            return {
                "cached": True,
                "ticker": ticker,
                "risk_profile": req.risk_profile,
                "sentiment_score": sentiment_score,
                "report": report_text,
                "audio_url": f"/{mp3_path}"
            }

        # 2. Fetch Raw Market Data
        print(f"Fetching from yfinance and Gemini for {ticker} ({risk})")
        raw_market_data = fetch_market_data(ticker)
        
        # 3. Analyze Sentiment & Generate Strategy (Gemini API)
        gemini_result = analyze_and_strategize(ticker, req.risk_profile, raw_market_data)
        sentiment_score = gemini_result["sentiment_score"]
        strategy_brief = gemini_result["report"]
        
        # 4. Generate Voiceover using edge-tts
        audio_url = await generate_voiceover(strategy_brief, ticker, req.risk_profile)
        
        # 5. Save local txt cache (ONLY IF SUCCESSFUL)
        if gemini_result.get("success"):
            with open(txt_path, "w", encoding="utf-8") as f:
                f.write(f"{sentiment_score}\n{strategy_brief}")
        else:
            print(f"Skipping cache for {ticker} due to AI engine failure")

        return {
            "cached": False,
            "ticker": ticker,
            "risk_profile": req.risk_profile,
            "sentiment_score": sentiment_score,
            "report": strategy_brief,
            "audio_url": audio_url
        }

        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
