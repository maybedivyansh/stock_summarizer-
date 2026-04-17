import yfinance as yf

def fetch_market_data(ticker: str) -> str:
    """
    Fetch raw market data from Yahoo Finance.
    Returns a unified string of data to be fed into Gemini.
    """
    try:
        stock = yf.Ticker(ticker)
        
        # Get historical data for the last 5 days
        hist = stock.history(period="5d")
        
        # Get recent news
        news = stock.news[:5] if stock.news else []
        news_headlines = "\n".join([f"- {item.get('title', '')}" for item in news])
        
        info = stock.info
        current_price = info.get('currentPrice', 'N/A')
        recommendation = info.get('recommendationKey', 'N/A')
        
        data_summary = f"""
Ticker: {ticker}
Current Price: {current_price}
Analyst Recommendation: {recommendation}

Last 5 Days Action:
{hist[['Close', 'Volume']].to_string()}

Recent News:
{news_headlines}
        """
        
        return data_summary.strip()
    except Exception as e:
        return f"Failed to fetch detailed data for {ticker}. Error: {e}"
