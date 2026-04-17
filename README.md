# NLP Financial Advisor

A full-stack application that provides AI-powered financial advisory strategies and insights. The application accepts a stock ticker symbol and a user's risk profile, fetches real-time market data, and uses Google GenAI to formulate a strategic investment report. The report is synthesized into a voiceover using edge-tts.

## Architecture

This project is divided into two parts: a FastAPI Python backend and a React/Next.js frontend. It does not rely on a persistent database. Instead, it utilizes an efficient local-caching architecture (saving text and MP3 files) to ensure duplicate requests load instantly without triggering redundant API calls.

### Backend (`/backend`)
- **Framework**: FastAPI
- **Features**:
  - `yfinance` integration for collecting real-time market metrics.
  - `google-genai` integration for running sentiment analysis and strategy generation (replaces prior MongoDB/Perplexity stack).
  - `edge-tts` for dynamic report-to-voice text-to-speech rendering, served as static files dynamically.
  - Local caching system capturing AI reports (`.txt`) and audio files (`.mp3`).

### Frontend (`/frontend`)
- **Framework**: Next.js 16 with React 19
- **Libraries**: Tailwind CSS, Framer Motion, Lucide React
- **Features**:
  - `DashboardInterface`: Main orchestration for form inputs (Ticker + Risk Profile).
  - `ReportDisplay`: Clean markdown-rendered readout of the generated strategy model.
  - `AudioPlayer`: Controls for playing the dynamically loaded TTS voiceover.

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- Python (3.9+ recommended)
- A Google Gemini API Key

### Backend Setup

1. Open a terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows, use `venv\Scripts\activate`
   ```
3. Install the dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Configure your environment variables:
   - Create a `.env` file in the `backend` directory with your Google Gemini API key:
     ```
     GEMINI_API_KEY=your_google_gemini_key
     ```
5. Run the FastAPI development server:
   ```bash
   uvicorn main:app --reload --port 8000
   ```
   The API will run at `http://localhost:8000`.

### Frontend Setup

1. Open a terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the Next.js development server:
   ```bash
   npm run dev
   ```
   The site will be available at `http://localhost:3000`.

## Recent Updates

- Refactored away from MongoDB and Perplexity, replacing them with Yahoo Finance data pulling and the Google GenAI SDK.
- Implemented file-based local caching architecture for fast retrieval of previously generated financial reports and voiceovers.
- Fixed backend static file mounting for `/static/audio`, resolving playback issues on the frontend.
- Added dummy API keys for environment variable completion.

## License

This project is open-source. Feel free to use and modify.
