export default function QuestionBox({ question }) {
  if (!question) return null;

  return (
    <div style={styles.box}>
      <p style={styles.label}>Therapist Question</p>
      <p style={styles.text}>{question}</p>
    </div>
  );
}

const styles = {
  box: {
    background: "#f1f5ff",
    border: "1px solid #d0ddff",
    padding: "14px",
    borderRadius: "10px",
    marginBottom: "15px",
  },
  label: {
    fontSize: "14px",
    color: "#4a6eff",
    marginBottom: "6px",
  },
  text: {
    fontSize: "16px",
    fontWeight: "500",
  },
};
