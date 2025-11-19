export default function TranscriptExporter({ messages }) {
  const exportTxt = () => {
    const content = messages
      .map((m) => `${m.sender.toUpperCase()}: ${m.text}`)
      .join("\n");

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "session_transcript.txt";
    a.click();
  };

  return (
    <button style={styles.btn} onClick={exportTxt}>
      Export Transcript
    </button>
  );
}

const styles = {
  btn: {
    padding: "8px 16px",
    border: "1px solid #ccc",
    background: "#100505ff",
    borderRadius: "6px",
    cursor: "pointer",
  },
};
