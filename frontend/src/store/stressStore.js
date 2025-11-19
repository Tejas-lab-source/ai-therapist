import { create } from "zustand";

export const useStressStore = create((set) => ({
  stress: 0,
  graphData: [],

  updateStress: (value) =>
    set((state) => {
      const updated = [...state.graphData, value];
      if (updated.length > 60) updated.shift(); // keep last 60 points
      return {
        stress: value,
        graphData: updated,
      };
    }),
}));
