"use client";

import { useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utills";
import { Button } from "./Button";

interface IRunawayButton {
    children: ReactNode;
    className?: string;
}

const PADDING = 16;
const MIN_JUMP = 80;

export function RunawayButton({ children, className }: IRunawayButton) {
    const ref = useRef<HTMLButtonElement>(null);
    const [position, setPosition] = useState<{ x: number; y: number } | null>(null);

    const runAway = () => {
        const button = ref.current;
        const parent = button?.offsetParent as HTMLElement | null;
        if (!button || !parent) return;

        const maxX = parent.clientWidth - button.offsetWidth - PADDING;
        const maxY = parent.clientHeight - button.offsetHeight - PADDING;
        const current = { x: button.offsetLeft, y: button.offsetTop };

        let next = current;
        for (let i = 0; i < 10; i++) {
            next = {
                x: PADDING + Math.random() * (maxX - PADDING),
                y: PADDING + Math.random() * (maxY - PADDING),
            };
            if (Math.hypot(next.x - current.x, next.y - current.y) > MIN_JUMP) break;
        }

        setPosition(next);
    };

    return (
        <Button
            ref={ref}
            variant="secondary"
            onPointerEnter={(e) => e.pointerType === "mouse" && runAway()}
            onPointerDown={(e) => {
                e.preventDefault();
                runAway();
            }}
            style={position ? { left: position.x, top: position.y } : undefined}
            className={cn(
                "z-10 touch-none border-white bg-white opacity-50 shadow-md transition-[left,top] duration-200 ease-out",
                { absolute: position },
                className,
            )}
        >
            {children}
        </Button>
    );
}
