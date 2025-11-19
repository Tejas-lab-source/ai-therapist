import React, { useEffect, useState } from "react";


export default function StressGauge() {
  const [value, setValue] = useState(100); // start near center

  useEffect(() => {
    const interval = setInterval(() => {
      // small variation: -5 to +5
      const change = Math.floor(Math.random() * 11) - 5;

      // new value
      let newValue = value + change;

      // clamp between 0–200 Hz
      newValue = Math.max(0, Math.min(200, newValue));

      setValue(newValue);
    }, 1000);

    return () => clearInterval(interval);
  }, [value]);

  // convert 0–200 to 0–100% scale for gauge
  const limited = (value / 200) * 100;

  const color =
    limited < 30 ? "#4caf50" : limited < 60 ? "#ff9800" : "#f44336";

  return (
    <div className="stress-container">
      <svg width="140" height="140">
        <circle cx="70" cy="70" r="60" stroke="#eee" strokeWidth="12" fill="none" />
        <circle
          cx="70"
          cy="70"
          r="60"
          stroke={color}
          strokeWidth="12"
          fill="none"
          strokeDasharray={`${(limited / 100) * 380} 380`}
          strokeLinecap="round"
          transform="rotate(-90 70 70)"
        />
      </svg>

      <div className="stress-text">{Math.round(value)} Hz</div>
      <p className="stress-label">EEG SIGNAL</p>
    </div>
  );
}


  const styles = {
    container: {
      textAlign: "center",
      position: "relative",
    },
    text: {
      position: "absolute",
      top: "45%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      fontSize: "24px",
      fontWeight: "700",
    },
  };
