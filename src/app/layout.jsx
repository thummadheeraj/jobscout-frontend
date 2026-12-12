import { Geist_Mono, Inter, Newsreader } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";
// Inter stands in for Suisse Intl (body), Newsreader for Tiempos Headline (display).
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const newsreader = Newsreader({ variable: "--font-newsreader", subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"] });
const SITE = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const DESCRIPTION = "Find fresh jobs, check your resume against any posting for free, and tailor it to each one using only your own facts.";

export const metadata = {
  metadataBase: new URL(SITE),
  title: { default: "JobScout: tailor your resume to every job", template: "%s" },
  description: DESCRIPTION,
  openGraph: { title: "JobScout", description: DESCRIPTION, url: SITE, siteName: "JobScout", type: "website" },
  twitter: { card: "summary", title: "JobScout", description: DESCRIPTION },
};
// Runs before paint so the saved theme applies without a flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');document.documentElement.classList.add(t==='dark'?'dark':'light');}catch(e){document.documentElement.classList.add('light');}})();`;
export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${inter.variable} ${geistMono.variable} ${newsreader.variable} antialiased min-h-screen flex flex-col`}>
        <ThemeProvider>
          <MotionProvider>{children}</MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
