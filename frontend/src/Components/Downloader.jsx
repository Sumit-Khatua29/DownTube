import { useEffect, useState } from "react";

function Downloader() {
  const [url, setUrl] = useState("");
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    const interval = setInterval(async () => {
      const res = await fetch("http://localhost:8000/progress");
      const data = await res.json();
      setProgress(data.percent);
      setStatus(data.status);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const start = async () => {
    await fetch("http://localhost:8000/download", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });
  };

  const pause = async () => {
    await fetch("http://localhost:8000/pause", { method: "POST" });
  };

  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center">
      <div className="card p-4 shadow" style={{ width: "36rem" }}>
        <h4 className="text-center mb-3">YouTube Downloader</h4>

        <input
          className="form-control mb-3"
          placeholder="Paste YouTube URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />

        <div className="d-flex gap-2 mb-3">
          <button className="btn btn-success w-50" onClick={start}>
            ▶ Start
          </button>
          <button
            className="btn btn-warning w-50"
            onClick={pause}
            disabled={status === "merging" || status === "completed"}
          >
            ⏸ Pause
          </button>
        </div>

        <div className="progress">
          <div
            className="progress-bar progress-bar-striped progress-bar-animated"
            style={{ width: `${progress}%` }}
          >
            {progress}%
          </div>
        </div>

        <div className="text-center mt-2 text-muted">Status: {status}</div>
      </div>
    </div>
  );
}

export default Downloader;
