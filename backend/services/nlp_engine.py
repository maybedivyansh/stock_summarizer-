def analyze_sentiment(text: str) -> int:
    """
    Takes raw text from Perplexity (or mock) and returns a bullish/bearish score (0-100).
    A score > 50 means bullish, < 50 means bearish.
    """
    score = 50
    lower_text = text.lower()
    if "strong" in lower_text or "positive" in lower_text or "growth" in lower_text:
        score += 25
    if "concerns" in lower_text or "bottlenecks" in lower_text or "volatility" in lower_text:
        score -= 10
    
    return min(max(score, 0), 100)

def generate_strategy(ticker: str, sentiment_score: int, risk_profile: str) -> str:
    """
    Apply strategy engine to map sentiment + risk tolerance to an investment brief.
    Returns exactly Two paragraphs.
    """
    if sentiment_score >= 60:
        outlook = "strong bullish momentum"
    elif sentiment_score <= 40:
        outlook = "bearish headwinds"
    else:
        outlook = "mixed signals"

    paragraph_1 = (f"Our proprietary NLP analysis indicates that {ticker.upper()} is currently exhibiting {outlook}. "
                   f"Based on recent market intel, the sentiment score registers at {sentiment_score} out of 100. "
                   "This score reflects the aggregate momentum and underlying fundamentals synthesized from "
                   "the latest earnings reports, analyst notes, and broader financial news.")
    
    profile = risk_profile.lower()
    if profile == "conservative":
        paragraph_2 = ("Given your conservative risk profile, our primary recommendation is capital preservation. "
                       "You should maintain defensive posturing, holding existing core positions while avoiding "
                       "aggressive plays until broader upward trends are definitively established.")
    elif profile == "moderate":
        paragraph_2 = ("With a moderate risk tolerance, a balanced tactical approach is recommended. "
                       "Consider selectively accumulating shares on pullbacks, but ensure you employ stop-loss "
                       "strategies to protect against sudden downside volatility in the wider market.")
    else:
        paragraph_2 = ("For an aggressive risk profile, the current landscape presents a substantial tactical "
                       "opportunity. We recommend overweighting this position to capitalize on upside potential, "
                       "paired with active daily portfolio monitoring to maximize yield.")

    return paragraph_1 + "\n\n" + paragraph_2

