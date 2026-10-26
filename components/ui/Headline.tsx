import { cn } from "@/lib/utills";
import { ReactNode } from "react";


const sizes = {
  xl: "text-3xl sm:text-4xl font-extrabold",
  lg: "text-2xl sm:text-3xl font-bold",
  md: "text-xl sm:text-2xl font-semibold",
};

type HeadlineProps = {
  as?: "h1" | "h2" | "h3" | "h4";
  size?: "xl" | "lg" | "md";
  className?: string;
  children: ReactNode;
};


export function Headline({ as: Tag = "h1", size = "xl", className, children }: HeadlineProps) {
    return <Tag className={cn("font-display", sizes[size], className)}>{children}</Tag>;
}