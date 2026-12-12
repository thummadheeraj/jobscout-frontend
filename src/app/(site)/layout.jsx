import { Navbar } from "@/components/layout/Navbar";
import { SiteFooter } from "@/components/landing/SiteFooter";

/** Public marketing pages: landing navbar and footer. Signed-in users have their own versions inside the app. */
export default function SiteLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="w-full flex-1">{children}</main>
      <SiteFooter />
    </>
  );
}
