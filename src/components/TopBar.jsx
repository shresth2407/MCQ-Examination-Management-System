import React from "react";

export default function TopBar({ title, timeLeft }) {
  const mins = Math.floor(timeLeft / 60);
  const secs = (timeLeft % 60).toString().padStart(2, "0");
  return (
    <div style={bar}>
      <div style={{ fontWeight: 700 }}>{title}</div>
      <div style={{ fontSize: 18 }}>⏳ {mins}:{secs}</div>
    </div>
  );
}

const bar = { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 20px", background: "#fff", borderBottom: "1px solid #eee", position: "sticky", top: 0, zIndex: 10 };
