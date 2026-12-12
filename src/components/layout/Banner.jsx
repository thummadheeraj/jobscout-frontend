import Link from "next/link";
/** Black announcement bar above the nav. */
export function Banner() {
  return (
    <Link href="/signup" className="group flex h-10 w-full items-center justify-center bg-black px-4">
      <span className="flex items-center gap-2">
        <span className="text-[13px] md:text-[15px] leading-none text-gray-200 transition-colors group-hover:text-white md:font-medium">
          ATS-friendly resume tailoring is live
        </span>
        <span className="hidden md:inline-flex items-center gap-1 px-2">
          <span className="text-[15px] leading-none font-medium text-gray-400 transition-colors group-hover:text-gray-200">Get started</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className="text-gray-400 transition-all group-hover:translate-x-1 group-hover:text-gray-200"
            aria-hidden="true"
          >
            <path d="M4 10h12M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </span>
    </Link>
  );
}
