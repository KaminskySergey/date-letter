"use client";
import { cn } from "@/lib/utills";
import { useLetterStore } from "@/store/letter-store";

 

 
export function PhoneFrame() {
  const { gradient } = useLetterStore((state) => state);
  return (
    <div className={cn("relative w-72 h-150 rounded-[45px] border-8 border-black")} style={{ background: gradient }}>
        <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-22.5 h-5.5 bg-zinc-900 rounded-full z-20">
        </div>
        
        <div className="absolute -left-3 top-20 w-1.5 h-8 bg-zinc-900 rounded-l-md shadow-md"></div>
        
        <div className="absolute -left-3 top-36 w-1.5 h-12 bg-black rounded-l-md shadow-md"></div>
        
        <div className="absolute -left-3 top-52 w-1.5 h-12 bg-black rounded-l-md shadow-md"></div>
        
        <div className="absolute -right-3 top-36 w-1.5 h-16 bg-black rounded-r-md shadow-md"></div>
    </div>
  );
}