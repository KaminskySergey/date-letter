import { Heart } from "lucide-react";
import Link from "next/link";



export function Logo() {
	return (
		<Link href="/" className="flex items-center gap-2">
			<div className="flex items-center p-2 justify-center w-12 h-12 rounded-full sunset-gradient-bg">
                <Heart className=" fill-white w-8 h-8 stroke-white" />
            </div>
			<span className="font-bold text-2xl font-display sunset-gradient">Date Letter</span>
		</Link>
	);
}
