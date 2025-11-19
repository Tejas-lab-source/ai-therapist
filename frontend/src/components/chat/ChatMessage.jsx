export default function ChatMessage({ sender, text }) {
  const isUser = sender === "user";

  return (
    <div
      style={{
        display: "flex",
        justifyContent: isUser ? "flex-end" : "flex-start",
        marginBottom: "10px",
      }}
    >
      <div
        style={{
          maxWidth: "70%",
          padding: "10px 14px",
          borderRadius: "10px",
          background: isUser ? "#4a90e2" : "#eaeaea",
          color: isUser ? "white" : "black",
          lineHeight: "1.4",
        }}
      >
        {text}
      </div>
    </div>
  );
}
