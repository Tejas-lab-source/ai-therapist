import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const navigate = useNavigate();

  const startSession = () => {
    navigate("/session");
  };

  return (
    <div style={styles.container}>
      <h1>AI Therapist</h1>
      <p>Start your 5-minute session.</p>

      <button onClick={startSession} style={styles.button}>
        Start Session
      </button>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "20px",
  },
  button: {
    padding: "12px 24px",
    fontSize: "18px",
    cursor: "pointer",
  },
};
