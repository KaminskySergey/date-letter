"use client"
import { cn } from "@/lib/utills";
import { CardWrapper } from "../ui/CardWrapper";
import { gradients } from "@/const/gradients";
import { useStepsStore } from "@/store/step-store";
import { openings } from "@/const/openings";
import { useLetterStore } from "@/store/letter-store";

   

export function StepFirst() {
    const gradient= useLetterStore((state) => state.gradient);
    const setGradient= useLetterStore((state) => state.setGradient);

    const nextStep = useStepsStore((state) => state.nextStep);

    const opening = useLetterStore((state) => state.opening);
    const setOpening = useLetterStore((state) => state.setOpening);

    return (
        <>
        <CardWrapper title="Vibe (Live Background)" subtitle="Experience the magic of live backgrounds that bring your content to life.">
             <ul className="flex gap-3 flex-wrap">
                {
                    gradients.map((el) => (
                    <li key={el.id}>
                        <button type="button" style={{ background: el.value }} className={cn("w-25 cursor-pointer transition-all  h-16 rounded-md", {
                            "ring-2  ring-green": gradient === el.value,
                        })} onClick={() => setGradient(el.value)}>
                        </button>
                    </li>
                ))
                }
             </ul>

        </CardWrapper>
        <CardWrapper title="How will the letter open?" subtitle="Pick the little ritual that reveals your letter.">
             <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {
                    openings.map((el) => {
                        const Icon = el.icon;
                        const isActive = opening === el.id;
                        return (
                            <li key={el.id}>
                                <button type="button" aria-pressed={isActive} className={cn("flex h-full w-full cursor-pointer flex-col items-start gap-3 rounded-2xl border-2 p-4 text-left transition-all hover:border-primary-fixed-dim", {
                                    "border-primary bg-surface-container": isActive,
                                    "border-border bg-white": !isActive,
                                })} onClick={() => setOpening(el.id)}>
                                    <span className={cn("flex h-10 w-10 items-center justify-center rounded-full", {
                                        "sunset-gradient-bg text-white": isActive,
                                        "bg-surface-container text-primary": !isActive,
                                    })}>
                                        <Icon className="h-5 w-5" />
                                    </span>
                                    <span className="font-bold text-on-surface">{el.name}</span>
                                    <span className="text-sm text-on-surface-variant">{el.description}</span>
                                </button>
                            </li>
                        );
                    })
                }
             </ul>
        </CardWrapper>
        </>
    )
}
