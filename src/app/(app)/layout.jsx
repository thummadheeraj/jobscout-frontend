import { Navbar } from "@/components/layout/Navbar";
export default function AppLayout({ children }) {
  return (
    <>
      <Navbar authed />
      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-10">{children}</main>
    </>
  );
}
