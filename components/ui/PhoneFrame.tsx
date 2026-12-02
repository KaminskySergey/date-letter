"use client";

import { RotateCcw } from "lucide-react";
import { useCallback, useState } from "react";
import { cn } from "@/lib/utills";
import { useLetterStore } from "@/store/letter-store";
import type { OpeningId } from "@/const/openings";
import { FogOpening } from "@/components/openings/FogOpening";
import { RibbonOpening } from "@/components/openings/RibbonOpening";
import { WarmOpening } from "@/components/openings/WarmOpening";
import Sticker from "./Sticker";

 
const covers = {
  ribbon: RibbonOpening,
  warm: WarmOpening,
  fog: FogOpening,
} satisfies Record<OpeningId, React.ComponentType<{ onOpen: () => void }>>;
 
export function PhoneFrame() {
  const gradient = useLetterStore((state) => state.gradient);
  const opening = useLetterStore((state) => state.opening);
  const [round, setRound] = useState(0);
  const [openedKey, setOpenedKey] = useState<string | null>(null);
  const coverKey = `${opening}-${round}`;
  const isOpened = openedKey === coverKey;
  const handleOpen = useCallback(() => setOpenedKey(coverKey), [coverKey]);
  const Cover = covers[opening];
  return (
    <div className="flex w-72 flex-col items-center gap-4">
    <div className={cn("relative w-72 h-150 rounded-[45px] border-8 border-black")} style={{ background: gradient }}>
        {!isOpened &&<div className="absolute inset-0 overflow-hidden rounded-[37px]">
           <Cover key={coverKey} onOpen={handleOpen} />
        </div>}

 {isOpened && <div className="flex flex-col items-center gap-4">
        <Sticker  />
        <p className="text-white font-bold text-center text-[24px]">Gehst du mit mir auf ein Date? ❤️</p>
      </div>}
        <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-22.5 h-5.5 bg-zinc-900 rounded-full z-20">
        </div>
        
        <div className="absolute -left-3 top-20 w-1.5 h-8 bg-zinc-900 rounded-l-md shadow-md"></div>
        
        <div className="absolute -left-3 top-36 w-1.5 h-12 bg-black rounded-l-md shadow-md"></div>
        
        <div className="absolute -left-3 top-52 w-1.5 h-12 bg-black rounded-l-md shadow-md"></div>
        
        <div className="absolute -right-3 top-36 w-1.5 h-16 bg-black rounded-r-md shadow-md"></div>
    </div>

    <button type="button" onClick={() => setRound((r) => r + 1)} className="flex cursor-pointer items-center gap-2 rounded-full border-2 border-outline-variant bg-white px-5 py-2 text-sm font-semibold text-on-surface shadow-sm transition-colors hover:border-primary hover:text-primary">
      <RotateCcw className="h-4 w-4" /> Replay
    </button>
    </div>
  );
}
