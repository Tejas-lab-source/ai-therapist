// src/components/chat/ChatWindow.jsx
import { useEffect, useRef } from "react";
import ChatMessage from "./ChatMessage";
import InputBar from "./InputBar";
import { useSessionStore } from "../../store/sessionStore";
import { sendWS, getWS } from "../../lib/websocket";

export default function ChatWindow() {
  const messages = useSessionStore((s) => s.messages);
  const addMessage = useSessionStore((s) => s.addMessage);
  const bottomRef = useRef();

  // auto-scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  const sendMessage = (text) => {
    const msg = { sender: "user", text, timestamp: new Date().toISOString() };
    addMessage(msg);

    // send to backend via WS (if available)
    sendWS({
      type: "message:user",
      payload: msg,
    });

    // optimistic UI: you may wait for server reply for therapist message
  };

  return (
    <div
      style={{
        height: "100%",
        border: "1px solid #ddd",
        borderRadius: "10px",
        display: "flex",
        flexDirection: "column",
        background: "white",
      }}
    >
      <div
        style={{
          flex: 1,
          padding: "15px",
          overflowY: "auto",
        }}
      >
        {messages.map((m, idx) => (
          <ChatMessage key={idx} sender={m.sender} text={m.text} />
        ))}

        <div ref={bottomRef} />
      </div>

      <InputBar onSend={sendMessage} />
    </div>
  );
}
