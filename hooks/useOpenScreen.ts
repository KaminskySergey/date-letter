import { FogOpening } from "@/components/openings/FogOpening";
import { RibbonOpening } from "@/components/openings/RibbonOpening";
import { WarmOpening } from "@/components/openings/WarmOpening";
import { OpeningId } from "@/const/openings";
import { useLetterStore } from "@/store/letter-store";
import { useCallback, useState } from "react";

const covers = {
    ribbon: RibbonOpening,
    warm: WarmOpening,
    fog: FogOpening,
} satisfies Record<Exclude<OpeningId, "none">, React.ComponentType<{ onOpen: () => void }>>;

export const useOpenScreen = (round: number) => {

    const opening = useLetterStore((state) => state.opening);
        const [openedKey, setOpenedKey] = useState<string | null>(null);
        const coverKey = `${opening}-${round}`;
        const isOpened = opening === "none" || openedKey === coverKey;
        const handleOpen = useCallback(() => setOpenedKey(coverKey), [coverKey]);
        const Cover = opening === "none" ? null : covers[opening];
    return {
        isOpened,
        handleOpen,
        Cover,
        coverKey,
    };
}