import React, { useState } from "react";

/*
 Very simple flashcard viewer with prev/next and show answer toggle.
 flashcards: [{question,answer}]
*/
export default function FlashcardViewer({ flashcards = [] }) {
  const [idx, setIdx] = useState(0);
  const [show, setShow] = useState(false);

  if (!flashcards.length) return <div className="card">No flashcards yet.</div>;

  const card = flashcards[idx];

  return (
    <div className="card">
      <div style={{ marginBottom: 8 }}>
        <strong>Flashcard {idx + 1} / {flashcards.length}</strong>
      </div>
      <div style={{ minHeight: 80 }}>
        <div><strong>Q:</strong> {card.question}</div>
        {show && <div style={{ marginTop: 8 }}><strong>A:</strong> {card.answer}</div>}
      </div>
      <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
        <button onClick={() => { setIdx(Math.max(0, idx - 1)); setShow(false); }} className="secondary">Prev</button>
        <button onClick={() => { setIdx(Math.min(flashcards.length - 1, idx + 1)); setShow(false); }} className="secondary">Next</button>
        <button onClick={() => setShow(s => !s)}>{show ? "Hide Answer" : "Show Answer"}</button>
      </div>
    </div>
  );
}
