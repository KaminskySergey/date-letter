import { cn } from "@/lib/utills";

    
type ContainerProps = {
    className?: string;
    children: React.ReactNode;
};

export function Container({ className, children }: ContainerProps) {
    return <div className={cn(
            'w-full max-w-[1920px] mx-auto px-4 md:px-8',
            className
        )}>
        {children}
    </div>;
}


