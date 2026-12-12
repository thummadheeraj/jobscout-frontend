import { Reveal } from "@/components/ui/Reveal";
const ITEMS = [
  ["We keep text, not files.", "Your uploaded resume is read for its text and then discarded. Only the text is saved to your profile."],
  ["Your facts, reworded.", "Tailoring rewrites what is already true about you. It never adds skills, jobs, or numbers you did not provide."],
  ["Delete anytime.", "Remove your resume text or your whole account whenever you like. Exports are generated on demand and not kept."],
];
/** Dark band with a tick ruler, serif statement, and three commitments. */
export function Security() {
  return (
    <section id="privacy" style={{ background: "var(--dark-section)" }}>
      <div className="mx-auto max-w-[1328px] px-0 py-14">
        <div className="ruler" aria-hidden="true" />
        <div className="grid gap-12 border-x px-8 py-16 md:px-16 lg:grid-cols-2" style={{ borderColor: "rgba(255,255,255,0.14)" }}>
          <Reveal className="flex flex-col gap-6">
            <h2 className="display max-w-md text-5xl md:text-[56px] text-white">Your resume. Your words. Your edge.</h2>
            <p className="max-w-sm text-[17px] leading-[1.5] text-gray-400">Built so that the only person who decides what goes on your resume is you.</p>
          </Reveal>

          <div>
            {ITEMS.map(([title, body], i) => (
              <Reveal key={title} delay={i * 0.08} className={i > 0 ? "mt-6 border-t border-white/15 pt-6" : ""}>
                <p className="text-[18px] font-medium text-white">{title}</p>
                <p className="mt-2 text-[17px] leading-[1.5] text-gray-400">{body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
