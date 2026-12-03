"use client"
import { steps } from "@/const/steps";
import { useStepsStore } from "@/store/steps-store";
import { StepFirst } from "./step-first";
import { Button } from "../ui/Button";



export function StepsComponent() {
    const step = useStepsStore((state) => state.step);
    const nextStep = useStepsStore((state) => state.nextStep);
    const prevStep = useStepsStore((state) => state.prevStep);
    return (
        <>
        {step === 0 && <StepFirst />}
        <div className="flex justify-between gap-4">
            <Button variant="secondary" onClick={prevStep} disabled={step === 0}>
                Back
            </Button>
            <Button onClick={nextStep} disabled={step === steps.length - 1}>
                Next
            </Button>
        </div>
        </>
    )

}

