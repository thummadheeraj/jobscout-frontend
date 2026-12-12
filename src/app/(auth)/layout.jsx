import { Navbar } from "@/components/layout/Navbar";
export default function AuthLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="blueprint-grid flex-1 flex items-center justify-center px-6 py-16">
        <div className="relative z-10 w-full max-w-sm">{children}</div>
      </main>
    </>
  );
}
