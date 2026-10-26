import Link from "next/link";


export default function Home() {
  return (
     <Link href="/create" className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16">Create Letter</Link>
  );
}
