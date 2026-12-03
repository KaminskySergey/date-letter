import { gradients } from "@/const/gradients";
import { openings, type OpeningId } from "@/const/openings";
import { stickers, type StickerId } from "@/const/stickers";
import { create } from "zustand";
import { persist } from "zustand/middleware";



interface ILetterStore {
    gradient: string;
    setGradient: (gradient: string) => void;
    opening: OpeningId;
    setOpening: (opening: OpeningId) => void;
    invitationText: string;
    setInvitationText: (text: string) => void;
    icon: StickerId;
    setIcon: (icon: StickerId) => void;
}



export const useLetterStore = create<ILetterStore>()(
    persist(
        (set) => ({
            gradient: gradients[0].value,
            setGradient: (gradient: string) => set({ gradient }),

            opening: openings[0].id,
            setOpening: (opening: OpeningId) => set({ opening }),

            invitationText: "Gehst du mit mir auf ein Date? ❤️",
            setInvitationText: (invitationText) => set({ invitationText }),

            icon: stickers[0].id,
            setIcon: (icon) => set({ icon }),
        }),
        {
            name: "letter-store",
            skipHydration: true,
        },
    ),
);

