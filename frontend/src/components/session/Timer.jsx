import { useEffect, useState } from "react";

export default function Timer({ duration = 300, onEnd }) {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    if (timeLeft <= 0) {
      onEnd && onEnd();
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft]);

  const format = (t) => {
    const m = Math.floor(t / 60);
    const s = t % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <div style={styles.timer}>
      ⏳ {format(timeLeft)}
    </div>
  );
}

const styles = {
  timer: {
    fontSize: "22px",
    fontWeight: "600",
    background: "#ac3434ff",
    padding: "8px 15px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    width: "fit-content",
  },
};
