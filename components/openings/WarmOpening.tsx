"use client"
import { Heart } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utills";


const HOLD_MS = 1800;
// Starts at the bottom tip so the outline fills up both sides of the heart.
const HEART_PATH = "M50 90 C 22 70, 6 52, 6 33 C 6 18, 17 8, 30 8 C 39 8, 46 13, 50 21 C 54 13, 61 8, 70 8 C 83 8, 94 18, 94 33 C 94 52, 78 70, 50 90 Z";

export function WarmOpening({ onOpen }: { onOpen: () => void }) {
    const [progress, setProgress] = useState(0);
    const [holding, setHolding] = useState(false);
    const [done, setDone] = useState(false);
    const progressRef = useRef(0);

    useEffect(() => {
        if (done) return;
        let frame = 0;
        let last = performance.now();
        const tick = (now: number) => {
            const delta = (now - last) / HOLD_MS;
            last = now;
            const next = holding
                ? Math.min(progressRef.current + delta, 1)
                : Math.max(progressRef.current - delta * 1.5, 0);
            progressRef.current = next;
            setProgress(next);
            if (next >= 1) {
                setDone(true);
                return;
            }
            if (!holding && next === 0) return;
            frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [holding, done]);

    useEffect(() => {
        if (!done) return;
        const timeout = setTimeout(onOpen, 700);
        return () => clearTimeout(timeout);
    }, [done, onOpen]);

    return (
        <div className={cn("absolute inset-0 flex flex-col items-center justify-center gap-6 transition-opacity duration-700", { "pointer-events-none opacity-0": done })}>
            {/* Frost */}
            <div className="absolute inset-0 bg-linear-to-b from-sky-100 to-indigo-200 backdrop-blur-xl" style={{ opacity: 1 - progress * 0.5 }} />
            {/* Warm glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#FFA06A_0%,#FF6B4A_45%,transparent_75%)]" style={{ opacity: progress }} />

            <button
                type="button"
                aria-label="Hold to warm"
                onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    setHolding(true);
                }}
                onPointerUp={() => setHolding(false)}
                onPointerCancel={() => setHolding(false)}
                onKeyDown={(e) => {
                    if ((e.key === " " || e.key === "Enter") && !e.repeat) setHolding(true);
                }}
                onKeyUp={() => setHolding(false)}
                onContextMenu={(e) => e.preventDefault()}
                className={cn("relative flex h-32 w-32 cursor-pointer touch-none select-none items-center justify-center transition-transform", { "scale-90": holding })}
            >
                <svg className="absolute inset-0 overflow-visible drop-shadow-xl" viewBox="0 0 100 100">
                    <path d={HEART_PATH} strokeWidth="5" strokeLinejoin="round" className="fill-white stroke-white/60" />
                    <path d={HEART_PATH} pathLength={100} fill="none" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" className="stroke-primary" strokeDasharray={100} strokeDashoffset={100 * (1 - progress)} />
                </svg>
                <Heart className="relative -mt-3 h-10 w-10 text-primary" style={{ fill: `rgba(255, 107, 74, ${progress})` }} />
            </button>

            <p className="relative text-sm font-semibold text-on-surface-variant">
                {holding ? "Keep holding…" : "Hold to warm"}
            </p>
        </div>
    )
}
