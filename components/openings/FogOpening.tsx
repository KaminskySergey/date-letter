"use client"
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utills";


const BRUSH_SIZE = 48;
const CLEAR_RATIO = 0.5;

export function FogOpening({ onOpen }: { onOpen: () => void }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const lastPoint = useRef<{ x: number; y: number } | null>(null);
    const moves = useRef(0);
    const [started, setStarted] = useState(false);
    const [cleared, setCleared] = useState(false);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx) return;

        const { width, height } = canvas.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.scale(dpr, dpr);

        ctx.fillStyle = "rgba(226, 232, 240, 0.95)";
        ctx.fillRect(0, 0, width, height);
        for (let i = 0; i < 40; i++) {
            const x = Math.random() * width;
            const y = Math.random() * height;
            const radius = 30 + Math.random() * 60;
            const blob = ctx.createRadialGradient(x, y, 0, x, y, radius);
            blob.addColorStop(0, "rgba(255, 255, 255, 0.5)");
            blob.addColorStop(1, "rgba(255, 255, 255, 0)");
            ctx.fillStyle = blob;
            ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
        }
    }, []);

    useEffect(() => {
        if (!cleared) return;
        const timeout = setTimeout(onOpen, 700);
        return () => clearTimeout(timeout);
    }, [cleared, onOpen]);

    const checkCleared = (canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) => {
        const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
        let transparent = 0;
        let total = 0;
        for (let i = 3; i < data.length; i += 4 * 16) {
            total++;
            if (data[i] < 128) transparent++;
        }
        if (transparent / total >= CLEAR_RATIO) setCleared(true);
    };

    const wipe = (e: React.PointerEvent<HTMLCanvasElement>) => {
        const canvas = e.currentTarget;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        const rect = canvas.getBoundingClientRect();
        const point = { x: e.clientX - rect.left, y: e.clientY - rect.top };
        const from = lastPoint.current ?? point;

        ctx.globalCompositeOperation = "destination-out";
        ctx.lineWidth = BRUSH_SIZE;
        ctx.lineCap = "round";
        ctx.shadowColor = "black";
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(point.x + 0.1, point.y);
        ctx.stroke();

        lastPoint.current = point;
        moves.current++;
        if (moves.current % 8 === 0) checkCleared(canvas, ctx);
    };

    return (
        <div className={cn("absolute inset-0 transition-opacity duration-700", { "pointer-events-none opacity-0": cleared })}>
            <canvas
                ref={canvasRef}
                aria-label="Wipe the fog away"
                className="h-full w-full cursor-pointer touch-none backdrop-blur-md"
                onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    setStarted(true);
                    wipe(e);
                }}
                onPointerMove={(e) => {
                    if (lastPoint.current) wipe(e);
                }}
                onPointerUp={() => (lastPoint.current = null)}
                onPointerCancel={() => (lastPoint.current = null)}
            />
            <p className={cn("pointer-events-none absolute inset-x-0 bottom-16 text-center text-sm font-semibold text-on-surface-variant transition-opacity animate-pulse", { "opacity-0": started })}>
                Swipe to wipe the fog
            </p>
        </div>
    )
}
