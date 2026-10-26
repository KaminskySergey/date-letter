import { Header } from "@/components/ui/Header";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
    <Header />
      <main>
        {children}
      </main>
    </>
  );
}
