import { useState } from "react";

export default function InputBar({ onSend }) {
  const [msg, setMsg] = useState("");

  const handleSend = () => {
    if (!msg.trim()) return;
    onSend(msg.trim());
    setMsg("");
  };

  const handleKey = (e) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        padding: "10px",
        borderTop: "1px solid #ddd",
      }}
    >
      <input
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
        onKeyDown={handleKey}
        placeholder="Type your message..."
        style={{
          flex: 1,
          padding: "10px",
          fontSize: "16px",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      />

      <button
        onClick={handleSend}
        style={{
          padding: "10px 18px",
          fontSize: "16px",
          cursor: "pointer",
          borderRadius: "6px",
          background: "#4a90e2",
          color: "white",
          border: "none",
        }}
      >
        Send
      </button>
    </div>
  );
}
