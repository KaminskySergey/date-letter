import { Stepper } from "@/components/steps/Stepper";
import { StoreHydration } from "@/components/StoreHydration";
import { PhoneFrame } from "@/components/ui/PhoneFrame";


export default function CreateLayout({ children }: { children: React.ReactNode }) {


  return (
    <>
      <StoreHydration />
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-6 lg:gap-10 lg:px-6 lg:py-10">
      {/* Steps */}
      <section className="w-full">
        <Stepper />

      </section>

      {/* Main content */}
      <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-[3fr_2fr] lg:gap-12">
        {/* Left column */}
        <section className="flex min-w-0 flex-col gap-8">
          {children}
        </section>

        {/* Right column */}
        <aside className="hidden min-w-0 lg:block">
          <div className="sticky top-6">
            <PhoneFrame />
          </div>
        </aside>
      </div>
    </main>
    </>
  );
}
