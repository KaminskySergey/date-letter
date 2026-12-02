import { gradients } from "@/const/gradients";
import { openings, type OpeningId } from "@/const/openings";
import { create } from "zustand";
import { persist } from "zustand/middleware";



interface ILetterStore {
    gradient: string;
    setGradient: (gradient: string) => void;
    opening: OpeningId;
    setOpening: (opening: OpeningId) => void;

}



export const useLetterStore = create<ILetterStore>()(
    persist(
        (set) => ({
            gradient: gradients[0].value,
            setGradient: (gradient: string) => set({ gradient }),

            opening: openings[0].id,
            setOpening: (opening: OpeningId) => set({ opening }),
        }),
        {
            name: "letter-store",
            skipHydration: true,
        }
    )
);

