import { cn } from "@/lib/utills";

    
type CardWrapperProps = {
    className?: string;
    title: string;
    subtitle: string;
    children: React.ReactNode;
};

export function CardWrapper({ className, title, subtitle, children }: CardWrapperProps) {
    return <div className={cn(
            'w-full p-6 bg-white shadow-lg rounded-2xl px-4 md:px-8',
            className
        )}>
            <h2 className="text-black font-bold mb-2 text-xl">{title}</h2>
            <p className="text-gray-600 mb-4">{subtitle}</p>
            {children}
        </div>;
}


