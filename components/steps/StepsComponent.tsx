"use client"
import { steps } from "@/const/steps";
import { useStepsStore } from "@/store/steps-store";
import { StepFirst } from "./step-first";



export function StepsComponent() {
    const step = useStepsStore((state) => state.step);
    const nextStep = useStepsStore((state) => state.nextStep);
    const prevStep = useStepsStore((state) => state.prevStep);
    return (
        <>
        {step === 0 && <StepFirst />}
        <div className="flex justify-between gap-4">
            <button
                type="button"
                onClick={prevStep}
                disabled={step === 0}
                className="cursor-pointer rounded-full border-2 border-outline-variant px-6 py-3 font-semibold text-on-surface disabled:cursor-not-allowed disabled:opacity-40"
            >
                Back
            </button>
            <button
                type="button"
                onClick={nextStep}
                disabled={step === steps.length - 1}
                className="cursor-pointer rounded-full sunset-gradient-bg px-6 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
                Next
            </button>
        </div>
        </>
    )

}

