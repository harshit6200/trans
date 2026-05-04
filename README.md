# YouTube Transcription App

A simple web application to fetch and display transcripts from YouTube videos.

## Features

- Paste any YouTube video URL
- Get the full transcript with timestamps
- Copy transcript to clipboard
- Clean, dark-themed UI

## Tech Stack

- **Frontend**: React + TypeScript + Vite
- **Backend**: Python Flask + youtube-transcript-api
- **Styling**: Pure CSS

## Setup

### Prerequisites

- Node.js (v18+)
- Python (v3.8+)

### Installation

1. Install frontend dependencies:
```bash
npm install
```

2. Install backend dependencies:
```bash
pip install -r requirements.txt
```

## Running the App

### Start the Backend (Terminal 1)

```bash
python server.py
```

The Flask server will run on `http://localhost:5000`

### Start the Frontend (Terminal 2)

```bash
npm run dev
```

The React app will run on `http://localhost:5173`

## Usage

1. Open the app in your browser
2. Paste a YouTube video URL (e.g., `https://www.youtube.com/watch?v=dQw4w9WgXcQ`)
3. Click "Get Transcript"
4. View the transcript with timestamps
5. Click "Copy All" to copy the full transcript

## Notes

- Not all YouTube videos have transcripts available
- The video must have captions/subtitles enabled
- Transcripts are fetched in the video's default language
