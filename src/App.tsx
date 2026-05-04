import { useState } from "react";
import "./App.css";

interface TranscriptEntry {
  text: string;
  start: number;
  duration: number;
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60).toString().padStart(2, "0");
  const s = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

export default function App() {
  const [url, setUrl] = useState("");
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFetch = async () => {
    if (!url.trim()) return;
    setLoading(true);
    setError("");
    setTranscript([]);
    try {
      const res = await fetch("http://localhost:5000/transcript", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to fetch transcript");
      setTranscript(data.transcript);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const fullText = transcript.map((t) => t.text).join(" ");

  return (
    <div className="container">
      <h1>YouTube Transcription</h1>
      <p className="subtitle">Paste a YouTube video link to get its transcript</p>

      <div className="input-row">
        <input
          type="text"
          placeholder="https://www.youtube.com/watch?v=..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleFetch()}
        />
        <button onClick={handleFetch} disabled={loading || !url.trim()}>
          {loading ? "Loading..." : "Get Transcript"}
        </button>
      </div>

      {error && <div className="error">{error}</div>}

      {transcript.length > 0 && (
        <div className="result">
          <div className="result-header">
            <span>{transcript.length} segments</span>
            <button
              className="copy-btn"
              onClick={() => navigator.clipboard.writeText(fullText)}
            >
              Copy All
            </button>
          </div>
          <div className="transcript-box">
            {transcript.map((entry, i) => (
              <div key={i} className="entry">
                <span className="timestamp">{formatTime(entry.start)}</span>
                <span className="text">{entry.text}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
