import { useEffect } from "react";
import { connectWS, getWS } from "../lib/websocket";
import { useSessionStore } from "../store/sessionStore";
import { useStressStore } from "../store/stressStore";

export default function useWebSocket() {
  const addMessage = useSessionStore((s) => s.addMessage);
  const setQuestion = useSessionStore((s) => s.setQuestion);
  const updateStress = useStressStore((s) => s.updateStress);

  useEffect(() => {
    const ws = connectWS();

    ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);

        switch (msg.type) {
          case "sensor:update":
            updateStress(msg.value);
            break;

          case "question:new":
            setQuestion(msg.text);
            addMessage({
              sender: "therapist",
              text: msg.text,
            });
            break;

          case "message:bot":
            addMessage({
              sender: "therapist",
              text: msg.text,
            });
            break;

          default:
            console.warn("UNKNOWN WS EVENT:", msg);
        }
      } catch (err) {
        console.error("WS Parse Error:", err);
      }
    };
  }, []);
}
