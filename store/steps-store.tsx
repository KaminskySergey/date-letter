import { steps } from "@/const/steps";
import { create } from "zustand";



interface IStepsStore {
    step: number;
    setStep: (step: number) => void;
    nextStep: () => void;
    prevStep: () => void;
}



export const useStepsStore = create<IStepsStore>()((set) => ({
    step: 0,
    setStep: (step: number) => set({ step: Math.min(Math.max(step, 0), steps.length - 1) }),
    nextStep: () => set((state) => ({ step: Math.min(state.step + 1, steps.length - 1) })),
    prevStep: () => set((state) => ({ step: Math.max(state.step - 1, 0) })),
}));
