import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";

import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LineController,
  CategoryScale,
  LinearScale,
} from "chart.js";

ChartJS.register(
  LineElement,
  PointElement,
  LineController,
  CategoryScale,
  LinearScale
);

export default function StressMiniGraph() {
  const [stressValue, setStressValue] = useState(100); // start at mid point
  const [dataPoints, setDataPoints] = useState([]);

  // 🔥 Generate smooth stress value like StressGauge
  useEffect(() => {
    const interval = setInterval(() => {
      // Tiny smooth fluctuation: -3 to +3
      const change = Math.floor(Math.random() * 21) - 10;

      let newValue = stressValue + change;

      // Clamp between 0–200 Hz
      newValue = Math.max(0, Math.min(200, newValue));

      setStressValue(newValue);
    }, 1000);

    return () => clearInterval(interval);
  }, [stressValue]);

  // 🔥 Push value to graph dataset
  useEffect(() => {
    setDataPoints((prev) => {
      const updated = [...prev, stressValue];
      if (updated.length > 40) updated.shift(); // keep only 40 points
      return updated;
    });
  }, [stressValue]);

  const data = {
    labels: dataPoints.map((_, i) => i),
    datasets: [
      {
        data: dataPoints,
        borderColor: "#4a90e2",
        backgroundColor: "rgba(74, 144, 226, 0.2)",
        borderWidth: 2,
        tension: 0.3,
        pointRadius: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    animation: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { display: false },
      y: {
        min: 0,
        max: 200, // 📌 matches StressGauge range
        display: false,
      },
    },
  };

  return (
    <div style={{ height: "100px" }}>
      <Line data={data} options={options} />
    </div>
  );
}
