// src/services/emotion.service.js
async function predictEmotion(text = "") {
  const t = (text || "").toLowerCase();
  if (t.includes("sad") || t.includes("depress") || t.includes("unhappy")) return { label: "sad", score: 0.95 };
  if (t.includes("anx") || t.includes("scared") || t.includes("nerv")) return { label: "anxious", score: 0.95 };
  if (t.includes("angry") || t.includes("mad")) return { label: "angry", score: 0.95 };
  return { label: "neutral", score: 0.8 };
}

async function generateTherapistReply(text = "", emotion = { label: "neutral" }) {
  if (emotion.label === "sad") return "I'm really sorry you're feeling sad. Would you like to tell me what happened?";
  if (emotion.label === "anxious") return "I hear anxiety in your words. When did this start for you?";
  if (emotion.label === "angry") return "It sounds like anger. Can you describe what triggered it?";
  return "Thank you for sharing. Can you say more about that?";
}

module.exports = { predictEmotion, generateTherapistReply };
