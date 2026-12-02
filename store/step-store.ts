import { create } from "zustand";

interface StepsState {
  step: number;

  nextStep: () => void;
  backStep: () => void;
  setStep: (step: number) => void;
}

export const useStepsStore = create<StepsState>((set) => ({
  step: 1,

  nextStep: () =>
    set((state) => ({ step: state.step + 1 })),

  backStep: () =>
    set((state) => ({
      step: Math.max(1, state.step - 1),
    })),

  setStep: (step) => set({ step }),
}));