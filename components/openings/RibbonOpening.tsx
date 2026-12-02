"use client"
import { Ribbon } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utills";


type Stage = "idle" | "untie" | "open";

export function RibbonOpening({ onOpen }: { onOpen: () => void }) {
    const [stage, setStage] = useState<Stage>("idle");

    useEffect(() => {
        if (stage === "idle") return;
        const timeout = stage === "untie"
            ? setTimeout(() => setStage("open"), 500)
            : setTimeout(onOpen, 700);
        return () => clearTimeout(timeout);
    }, [stage, onOpen]);

    const isUntied = stage !== "idle";
    const isOpen = stage === "open";

    return (
        <div className="absolute inset-0">
            {/* Wrapping halves */}
            <div className={cn("absolute inset-y-0 left-0 w-1/2 bg-surface-container shadow-xl transition-transform duration-700 ease-in-out", { "-translate-x-full": isOpen })} />
            <div className={cn("absolute inset-y-0 right-0 w-1/2 bg-surface-container shadow-xl transition-transform duration-700 ease-in-out", { "translate-x-full": isOpen })} />

            {/* Ribbon bands */}
            <div className={cn("absolute inset-y-0 left-1/2 w-6 -translate-x-1/2 bg-primary shadow-md transition-transform duration-500 ease-in origin-top", { "scale-y-0": isUntied })} />
            <div className={cn("absolute inset-x-0 top-1/2 h-6 -translate-y-1/2 bg-primary shadow-md transition-transform duration-500 ease-in", { "scale-x-0": isUntied })} />

            {/* Bow */}
            <button
                type="button"
                aria-label="Untie the ribbon"
                disabled={isUntied}
                onClick={() => setStage("untie")}
                className={cn("absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full sunset-gradient-bg text-white shadow-xl ring-4 ring-white transition-all duration-500 hover:scale-110", {
                    "rotate-180 scale-0 opacity-0": isUntied,
                })}
            >
                <Ribbon className="h-10 w-10" />
            </button>

            <p className={cn("absolute inset-x-0 bottom-16 text-center text-sm font-semibold text-on-surface-variant transition-opacity animate-pulse", { "opacity-0": isUntied })}>
                Tap the bow to untie
            </p>
        </div>
    )
}
