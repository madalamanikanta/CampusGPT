import React, { useState } from "react";
import axiosClient from "../api/axiosClient";
import FlashcardViewer from "../components/FlashcardViewer";

export default function UploadNotes() {
  const [file, setFile] = useState(null);
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function uploadFile(e) {
    e.preventDefault();
    if (!file && !text) return alert("Upload a PDF or paste text first.");

    setLoading(true);
    try {
      if (file) {
        const form = new FormData();
        form.append("file", file);
        const res = await axiosClient.post("/api/notes/upload", form, {
          headers: { "Content-Type": "multipart/form-data" }
        });
        setResult(res.data.set);
      } else {
        const res = await axiosClient.post("/api/notes/upload", { text, sourceName: "inline-text" });
        setResult(res.data.set);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to process notes");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h2>Upload Notes (PDF) or Paste Text</h2>
      <form onSubmit={uploadFile}>
        <div className="form-row">
          <label>PDF file</label>
          <input type="file" accept="application/pdf" onChange={e => setFile(e.target.files[0])} />
        </div>
        <div className="form-row">
          <label>Or paste notes</label>
          <textarea rows="6" value={text} onChange={e => setText(e.target.value)} />
        </div>
        <div className="form-row">
          <button>{loading ? "Processing..." : "Generate Summary & Flashcards"}</button>
        </div>
      </form>

      {result && (
        <div>
          <div className="card">
            <h3>Summary</h3>
            <pre style={{ whiteSpace: "pre-wrap" }}>{result.summary}</pre>
          </div>

          <div>
            <h3>Flashcards</h3>
            <FlashcardViewer flashcards={result.flashcards || []} />
          </div>

          <div>
            <h3>Quiz Questions</h3>
            {(result.quizQuestions || []).map((q, i) => (
              <div key={i} className="card">
                <div><strong>Q:</strong> {q.question}</div>
                <ul>
                  {q.options.map((opt, j) => <li key={j}>{opt} {j === q.correctIndex ? "✅" : ""}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
