"use client";

import { RotateCcw } from "lucide-react";
import { cn } from "@/lib/utills";
import { useLetterStore } from "@/store/letter-store";
import PhoneFrameContent from "./PhoneFrameContent";
import ThemeEffects from "./ThemeEffects";
import { useState } from "react";

 

 
export function PhoneFrame() {
  const gradient = useLetterStore((state) => state.gradient);
  const [round, setRound] = useState(0);

  return (
      <div className="flex w-72 flex-col items-center gap-4">
          <div
              className={cn(
                  "relative w-72 h-150 py-6 px-[24px] rounded-[45px] border-8 border-black flex items-center gap-4",
              )}
              style={{ background: gradient }}
          >
              <ThemeEffects gradient={gradient} />
              <PhoneFrameContent round={round} />
              <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-22.5 h-5.5 bg-zinc-900 rounded-full z-20"></div>

              <div className="absolute -left-3 top-20 w-1.5 h-8 bg-zinc-900 rounded-l-md shadow-md"></div>

              <div className="absolute -left-3 top-36 w-1.5 h-12 bg-black rounded-l-md shadow-md"></div>

              <div className="absolute -left-3 top-52 w-1.5 h-12 bg-black rounded-l-md shadow-md"></div>

              <div className="absolute -right-3 top-36 w-1.5 h-16 bg-black rounded-r-md shadow-md"></div>
          </div>

          <button
              type="button"
              onClick={() => setRound((r) => r + 1)}
              className="flex cursor-pointer items-center gap-2 rounded-full border-2 border-line-strong bg-white px-5 py-2 text-sm font-semibold text-on-surface shadow-sm transition-colors hover:border-line-active hover:text-primary"
          >
              <RotateCcw className="h-4 w-4" /> Replay
          </button>
      </div>
  );
}
