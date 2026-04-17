import os
import edge_tts

# Ensure static directory exists
os.makedirs("static/audio", exist_ok=True)

async def generate_voiceover(text: str, ticker: str, risk_profile: str) -> str:
    """
    Generate audio from text using edge-tts.
    Saves file systematically to enable local caching.
    """
    voice = "en-US-ChristopherNeural"
    file_name = f"{ticker.upper()}_{risk_profile.lower()}"
    file_path = f"static/audio/{file_name}.mp3"
    
    communicate = edge_tts.Communicate(text, voice)
    await communicate.save(file_path)
    
    # Return relative URL for frontend
    return f"/{file_path}"
