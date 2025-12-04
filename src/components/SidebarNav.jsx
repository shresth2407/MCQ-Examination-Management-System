import React from "react";

export default function SidebarNav({ questions, currentIndex, onJump, answeredMap }) {
  return (
    <div style={sidebar}>
      <h4 style={{ marginTop: 0 }}>Questions</h4>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
        {questions.map((q, i) => (
          <button key={q._id} onClick={() => onJump(i)} style={{
            padding: 8,
            borderRadius: 6,
            border: currentIndex === i ? "2px solid #0b5fff" : "1px solid #ddd",
            background: answeredMap[q._id] ? "#e6f0ff" : "#fff"
          }}>
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

const sidebar = { width: 240, padding: 16, background: "#fff", borderRight: "1px solid #eee", height: "calc(100vh - 60px)", overflow: "auto", position: "sticky", top: 60 };
