import { AtsChecker } from "@/components/ats/AtsChecker";
import { AtsBadges, AtsCta, AtsFaq, AtsFunnel, AtsHero, AtsTips, WhatIsAts } from "@/components/ats/AtsSections";

export const metadata = {
  title: "Free ATS Resume Checker | JobScout",
  description: "Compare your resume to any job description. Get a keyword match score and see exactly which keywords you are missing. Free, no login.",
};

export default function AtsPage() {
  return (
    <>
      <AtsHero />
      <AtsBadges />
      <div className="mx-auto w-full max-w-[1328px] lg:border-x" style={{ borderColor: "var(--border)" }}>
        <AtsFunnel />
        <AtsChecker />
        <WhatIsAts />
        <AtsTips />
        <AtsCta />
        <AtsFaq />
      </div>
    </>
  );
}
