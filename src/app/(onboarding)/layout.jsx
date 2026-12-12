import { Navbar } from "@/components/layout/Navbar";
export default function OnboardingLayout({ children }) {
  return (
    <>
      <Navbar minimal />
      <main className="blueprint-grid flex-1 flex items-center justify-center px-6 py-12">
        <div className="relative z-10 w-full max-w-xl">{children}</div>
      </main>
    </>
  );
}
