"use client"
import { Check } from "lucide-react";
import { cn } from "@/lib/utills";
import { steps } from "@/const/steps";
import { useStepsStore } from "@/store/steps-store";


export function Stepper() {
    const step = useStepsStore((state) => state.step);
    const setStep = useStepsStore((state) => state.setStep);
    return (
        <nav aria-label="Progress">
            <ol className="flex items-center">
                {
                    steps.map((el, index) => {
                        const isDone = index < step;
                        const isActive = index === step;
                        return (
                            <li key={el.id} className={cn("flex items-center", { "flex-1": index < steps.length - 1 })}>
                                <button
                                    type="button"
                                    disabled={!isDone}
                                    onClick={() => setStep(index)}
                                    aria-current={isActive ? "step" : undefined}
                                    className={cn("flex items-center gap-2 shrink-0", { "cursor-pointer": isDone })}
                                >
                                    <span className={cn("flex h-10 w-10 items-center justify-center rounded-full border-2 font-bold transition-all", {
                                        "sunset-gradient-bg border-transparent text-white": isDone || isActive,
                                        "ring-4 ring-primary-fixed": isActive,
                                        "border-outline-variant bg-white text-outline": !isDone && !isActive,
                                    })}>
                                        {isDone ? <Check className="h-5 w-5" /> : index + 1}
                                    </span>
                                    <span className={cn("hidden font-semibold sm:inline", {
                                        "text-on-surface": isDone || isActive,
                                        "text-outline": !isDone && !isActive,
                                    })}>
                                        {el.title}
                                    </span>
                                </button>
                                {
                                    index < steps.length - 1 && (
                                        <span className="mx-3 h-0.5 flex-1 rounded-full bg-outline-variant">
                                            <span className={cn("block h-full rounded-full sunset-gradient-bg transition-all duration-300", isDone ? "w-full" : "w-0")} />
                                        </span>
                                    )
                                }
                            </li>
                        );
                    })
                }
            </ol>
        </nav>
    )
}
