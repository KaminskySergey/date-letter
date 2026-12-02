"use client"
import { cn } from "@/lib/utills";
import { CardWrapper } from "../ui/CardWrapper";
import { gradients } from "@/const/gradients";
import { useLetterStore } from "@/store/letter-store";
import { useStepsStore } from "@/store/step-store";
   

export function StepFirst() {
    const gradient= useLetterStore((state) => state.gradient);
    const setGradient= useLetterStore((state) => state.setGradient);
    const nextStep = useStepsStore((state) => state.nextStep);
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
             <button onClick={nextStep}>next</button>
        </CardWrapper>
        </>
    )
}
