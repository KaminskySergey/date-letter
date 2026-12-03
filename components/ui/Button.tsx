import type { ComponentProps } from "react";
import { cn } from "@/lib/utills";

interface IButton extends ComponentProps<"button"> {
    variant?: "primary" | "secondary" | "third";
}

export function Button({ variant = "primary", type = "button", className, ...props }: IButton) {
    return (
        <button
            type={type}
            className={cn(
                "cursor-pointer select-none rounded-full px-6 py-3 font-semibold disabled:cursor-not-allowed disabled:opacity-40",
                {
                    "sunset-gradient-bg text-white shadow-[0_10px_24px_-2px_rgba(255,51,102,0.38)] transition-shadow hover:shadow-[0_14px_28px_-2px_rgba(255,51,102,0.45)] disabled:shadow-none":
                        variant === "primary",
                    "border-2 border-line-strong text-on-surface": variant === "secondary",
                    "px-4 py-2": variant === "third",
                },
                className,
            )}
            {...props}
        />
    );
}
