// src/pages/SessionPage.jsx
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ChatWindow from "../components/chat/ChatWindow";
import Timer from "../components/session/Timer";
import StressGauge from "../components/session/StressGauge";
import StressMiniGraph from "../components/session/StressMiniGraph";
import QuestionBox from "../components/session/QuestionBox";
import TranscriptExporter from "../components/TranscriptExporter";
import useWebSocket from "../hooks/useWebSocket";
import { useSessionStore } from "../store/sessionStore";
import { useStressStore } from "../store/stressStore";

export default function SessionPage() {
  useWebSocket(); // connect and listen to WS events
  const messages = useSessionStore((s) => s.messages);
  const currentQuestion = useSessionStore((s) => s.currentQuestion);
  const stress = useStressStore((s) => s.stress);
  const graphData = useStressStore((s) => s.graphData);
  const navigate = useNavigate();

  const onEnd = () => {
    navigate("/report/dummy-session-id");
  };

  useEffect(() => {}, [stress]);

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h2 style={{ margin: 0, color: "#fff" }}>5-Min Session</h2>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Timer duration={300} onEnd={onEnd} />
          <TranscriptExporter messages={messages} />
        </div>
      </div>

      <div style={styles.grid}>
        {/* Left: Chat */}
        <div style={styles.left}>
          <ChatWindow />
        </div>

        {/* Right: controls */}
        <div style={styles.right}>
          <div style={styles.card}>
            <StressGauge value={stress} />
          </div>

          <div style={{ ...styles.card, marginTop: 16 }}>
            <h4 style={{ margin: "0 0 8px 0", color: "#fff" }}>Live Stress</h4>
            <div style={{ height: 110 }}>
              <StressMiniGraph stressValue={stress} />
            </div>
          </div>

          <div style={{ ...styles.card, marginTop: 16 }}>
            <QuestionBox question={currentQuestion} />
          </div>

          <div style={{ ...styles.card, marginTop: 16 }}>
            <h4 style={{ margin: "0 0 8px 0", color: "#fff" }}>Session Controls</h4>
            <button
              style={styles.endBtn}
              onClick={() => {
                navigate("/report/dummy-session-id");
              }}
            >
              End Session
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: 20,
    height: "100vh",
    boxSizing: "border-box",
    background: "#121212", // 🔥 DARK BACKGROUND
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 360px",
    gap: 20,
    height: "calc(100% - 60px)",
  },

  left: {
    height: "100%",
  },

  right: {
    height: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
  },

  card: {
    background: "#1e1e1e", // 🔥 VISIBLE DARK CARD
    border: "1px solid #3a3a3a",
    padding: 12,
    borderRadius: 10,
    color: "#fff",
  },

  endBtn: {
    padding: "10px 14px",
    background: "#f44336",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
  },
};
