"use client"
import { useEffect } from "react";
import { useLetterStore } from "@/store/letter-store";


// Restores persisted state after mount so server and client render the same first paint.
export function StoreHydration() {
    useEffect(() => {
        useLetterStore.persist.rehydrate();
    }, []);
    return null;
}
