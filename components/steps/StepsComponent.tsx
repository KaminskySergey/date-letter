'use client';
import { StepFirst } from "./step-first";
import { useStepsStore } from "@/store/step-store";



export function StepsComponent({}) {
    const step = useStepsStore((state) => state.step);
    return (
        <>
        {step === 1 && <StepFirst />}
        </>
    )

}