import { gradients } from "@/const/gradients";
import { create } from "zustand";
import { persist } from "zustand/middleware";



interface ILetterStore {
    gradient: string;
    setGradient: (gradient: string) => void;
}



export const useLetterStore = create<ILetterStore>()(
    persist(
        (set) => ({
            gradient: gradients[0].value,
            setGradient: (gradient: string) => set({ gradient }),
        }),
        {
            name: "letter-store",
        }
    )
);