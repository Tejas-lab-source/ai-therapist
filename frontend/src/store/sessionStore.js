import { create } from "zustand";

export const useSessionStore = create((set) => ({
  messages: [
    {
      sender: "therapist",
      text: "Hello, I am here with you. How are you feeling today?",
    },
  ],

  currentQuestion: null,

  addMessage: (msg) =>
    set((state) => ({
      messages: [...state.messages, msg],
    })),

  setQuestion: (question) =>
    set(() => ({
      currentQuestion: question,
    })),
}));
