"use client";
import { useEffect, useRef, useState } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { CtaLink, GuestOnly } from "@/components/layout/AuthContext";

// Sample content, shared by every template. The person is fictional.
const NAME = "Alex Morgan";
const TITLE = "Machine Learning Engineer";
const EMAIL = "alex.morgan@email.com";
const PHONE = "+1 (555) 014-2290";
const PLACE = "Austin, TX";
const LINKS = "linkedin.com/in/alexmorgan  |  github.com/alexmorgan";
const SUMMARY =
  "Machine learning engineer with 6+ years of experience building ranking, search and NLP systems that serve millions of users. Skilled at owning a model from first notebook to monitored production service, with a track record of turning vague product goals into measurable results. Strong collaborator across product, data and platform teams, and a steady mentor to junior engineers.";
const JOBS = [
  {
    role: "Senior ML Engineer",
    org: "Northwind Labs",
    place: "Austin, TX",
    dates: "Mar 2022 – Present",
    bullets: [
      "Built a job-ranking model that lifted click-through by 18% across 4M weekly users, validated with a 6-week A/B test and a staged rollout.",
      "Cut inference latency 42% (180 ms to 104 ms) by moving serving to ONNX Runtime with dynamic request batching on Kubernetes.",
      "Designed the shared feature store used by 9 teams, removing more than 30 duplicated data pipelines and cutting compute cost by 22%.",
      "Led the on-call rotation for the ML platform, holding 99.95% uptime and reducing mean time to recovery from 48 to 15 minutes.",
      "Mentored 3 engineers, two of whom were promoted, and introduced design reviews for every model that reaches production.",
    ],
  },
  {
    role: "Data Scientist",
    org: "Brightpath Analytics",
    place: "Remote",
    dates: "Jun 2019 – Feb 2022",
    bullets: [
      "Shipped a churn-prediction model used by 12 account managers, saving an estimated $1.1M a year in retained revenue.",
      "Automated weekly executive reporting in Python and SQL, saving 10 hours of analyst time every week.",
      "Ran 14 onboarding experiments, raising 30-day activation from 41% to 52% and informing the product roadmap.",
      "Partnered with engineering to move 5 notebooks into scheduled Airflow jobs with data-quality checks and alerting.",
    ],
  },
  {
    role: "Software Engineering Intern",
    org: "Cobalt Systems",
    place: "Dallas, TX",
    dates: "Summer 2018",
    bullets: [
      "Built an internal log-search tool in React and Elasticsearch that 40 engineers adopted within a month of launch.",
      "Wrote integration tests that raised coverage of the ingestion service from 54% to 81%.",
    ],
  },
];
const PROJECTS = [
  ["Resume Matcher", "Open-source ATS keyword scorer in Python with 1.2k GitHub stars, used by career centers at 3 universities."],
  ["Search Relevance Toolkit", "Offline evaluation library for ranking models (NDCG, MRR, recall@k) with 400+ weekly downloads."],
];
const SKILL_GROUPS = [
  ["Languages", "Python, SQL, TypeScript, Go, Bash"],
  ["ML & Data", "PyTorch, scikit-learn, XGBoost, Spark, Airflow, dbt, MLflow"],
  ["Cloud & Tools", "AWS (SageMaker, S3, EKS), Docker, Kubernetes, Terraform, Git"],
  ["Practices", "A/B testing, feature engineering, model monitoring, code review, system design"],
];
const EDU = { school: "University of Texas at Austin", degree: "B.S. in Computer Science (GPA 3.8)", dates: "May 2019" };
const CERTS = ["AWS Certified Machine Learning – Specialty (2023)", "Google Professional Data Engineer (2021)"];

export const SERIF = 'Georgia, "Times New Roman", serif';
export const SANS = 'Inter, "Helvetica Neue", Arial, sans-serif';
export const ACCENT = "#ff4200";
export const INK = "#1c1b17";

/** A US-letter page laid out at 612x792, scaled to fill whatever width the card gives it. Always white, like a real resume. */
export function Page({ children, font }) {
  const box = useRef(null);
  const [scale, setScale] = useState(0.55);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / 612);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={box} className="relative w-full overflow-hidden bg-white" style={{ aspectRatio: "8.5 / 11" }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 612,
          height: 792,
          padding: "38px 44px",
          boxSizing: "border-box",
          overflow: "hidden",
          color: INK,
          fontFamily: font,
          fontSize: 10,
          lineHeight: 1.38,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        {children}
      </div>
    </div>
  );
}

const row = { display: "flex", justifyContent: "space-between", gap: 12 };
const bullets = { margin: "2px 0 0 14px", listStyle: "disc", textAlign: "justify" };

/** Classic: centered name, thin rules, serif type. */
function Classic() {
  const h = { fontWeight: 700, fontSize: 10.5, textTransform: "uppercase", letterSpacing: 0.8, marginTop: 11, borderBottom: `1px solid ${INK}`, paddingBottom: 1 };
  return (
    <Page font={SERIF}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 24, fontWeight: 700 }}>{NAME}</div>
        <div style={{ fontSize: 9.5, marginTop: 2 }}>{TITLE}  |  {EMAIL}  |  {PHONE}  |  {PLACE}</div>
        <div style={{ fontSize: 9.5 }}>{LINKS}</div>
      </div>
      <div style={h}>Summary</div>
      <p style={{ marginTop: 3, textAlign: "justify" }}>{SUMMARY}</p>
      <div style={h}>Skills</div>
      {SKILL_GROUPS.map(([k, v]) => (
        <p key={k} style={{ marginTop: 1 }}><b>{k}:</b> {v}</p>
      ))}
      <div style={h}>Experience</div>
      {JOBS.map((j) => (
        <div key={j.role} style={{ marginTop: 5 }}>
          <div style={{ ...row, fontWeight: 700 }}>
            <span>{j.org}, {j.place}</span>
            <span>{j.dates}</span>
          </div>
          <div style={{ fontStyle: "italic" }}>{j.role}</div>
          <ul style={bullets}>{j.bullets.map((b) => (<li key={b}>{b}</li>))}</ul>
        </div>
      ))}
      <div style={h}>Education</div>
      <div style={{ ...row, marginTop: 3 }}>
        <span><b>{EDU.school}</b>, {EDU.degree}</span>
        <span>{EDU.dates}</span>
      </div>
    </Page>
  );
}

/** Modern: left-aligned name, orange section bars, projects and certifications. */
function Modern() {
  const h = { color: ACCENT, fontWeight: 700, fontSize: 10.5, textTransform: "uppercase", letterSpacing: 1.2, marginTop: 11, display: "flex", alignItems: "center", gap: 8 };
  const rule = <span style={{ flex: 1, height: 1, background: "#ddd" }} />;
  return (
    <Page font={SANS}>
      <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: -0.5 }}>{NAME}</div>
      <div style={{ color: ACCENT, fontWeight: 600, fontSize: 11.5 }}>{TITLE}</div>
      <div style={{ fontSize: 9, color: "#555", marginTop: 2 }}>{EMAIL}  |  {PHONE}  |  {PLACE}  |  {LINKS}</div>
      <div style={h}>Summary{rule}</div>
      <p style={{ marginTop: 3 }}>{SUMMARY}</p>
      <div style={h}>Experience{rule}</div>
      {JOBS.map((j) => (
        <div key={j.role} style={{ marginTop: 5 }}>
          <div style={{ ...row, fontWeight: 700 }}>
            <span>{j.role}</span>
            <span style={{ fontWeight: 400, color: "#666" }}>{j.dates}</span>
          </div>
          <div style={{ color: ACCENT }}>{j.org} · {j.place}</div>
          <ul style={{ ...bullets, textAlign: "left" }}>{j.bullets.map((b) => (<li key={b}>{b}</li>))}</ul>
        </div>
      ))}
      <div style={h}>Projects{rule}</div>
      {PROJECTS.map(([n, t]) => (
        <p key={n} style={{ marginTop: 2 }}><b>{n}</b> · {t}</p>
      ))}
      <div style={h}>Skills{rule}</div>
      {SKILL_GROUPS.slice(0, 3).map(([k, v]) => (
        <p key={k} style={{ marginTop: 1 }}><b>{k}:</b> {v}</p>
      ))}
      <div style={h}>Education{rule}</div>
      <div style={{ ...row, marginTop: 3 }}>
        <span><b>{EDU.school}</b> · {EDU.degree}</span>
        <span style={{ color: "#666" }}>{EDU.dates}</span>
      </div>
    </Page>
  );
}

/** Compact: label-value header block, grey summary bar, skills table, dense bullets. */
function Compact() {
  const h = { background: "#e4e4e0", fontWeight: 700, fontSize: 10, textTransform: "uppercase", padding: "1px 5px", marginTop: 10 };
  return (
    <Page font={SANS}>
      <div style={{ fontSize: 9.5, lineHeight: 1.5 }}>
        <div><b>Name:</b> {NAME}</div>
        <div><b>Title:</b> {TITLE}</div>
        <div><b>Email:</b> {EMAIL}</div>
        <div><b>Phone:</b> {PHONE}</div>
        <div><b>Links:</b> {LINKS}</div>
      </div>
      <div style={h}>Professional summary</div>
      <p style={{ marginTop: 3, textAlign: "justify" }}>{SUMMARY}</p>
      <div style={h}>Technical skills</div>
      <div style={{ marginTop: 3, border: "1px solid #ccc" }}>
        {SKILL_GROUPS.map(([k, v], i) => (
          <div key={k} style={{ display: "flex", borderTop: i ? "1px solid #ccc" : "none" }}>
            <b style={{ width: 90, padding: "1px 5px", background: "#f4f4f1", flexShrink: 0 }}>{k}</b>
            <span style={{ padding: "1px 5px" }}>{v}</span>
          </div>
        ))}
      </div>
      <div style={h}>Work experience</div>
      {JOBS.map((j) => (
        <div key={j.role} style={{ marginTop: 5 }}>
          <div style={{ ...row, fontWeight: 700 }}>
            <span>{j.role} — {j.org}, {j.place}</span>
            <span>{j.dates}</span>
          </div>
          <ul style={bullets}>{j.bullets.map((b) => (<li key={b}>{b}</li>))}</ul>
        </div>
      ))}
      <div style={h}>Education &amp; certifications</div>
      <div style={{ ...row, marginTop: 3 }}>
        <span><b>{EDU.school}</b>, {EDU.degree}</span>
        <span>{EDU.dates}</span>
      </div>
      <p style={{ marginTop: 1 }}>{CERTS.join("  ·  ")}</p>
    </Page>
  );
}

export const TEMPLATES = [
  {
    slug: "classic",
    name: "Classic",
    body: "Centered name with thin rules and plain section headings. The safe choice for any employer.",
    long: "A centered name, thin rules and plain serif section headings. It reads like a traditional resume, which is exactly what conservative employers expect.",
    tags: ["Mid-career professionals applying to large, established companies", "Finance, consulting, operations and other corporate roles"],
    Page: Classic,
  },
  {
    slug: "modern",
    name: "Modern",
    body: "Left-aligned name with orange section headings, projects and a clean skills list. A little personality.",
    long: "A left-aligned name, orange section headings and room for projects. Still a single column that parsers read cleanly, with a bit more personality.",
    tags: ["Engineers, designers and product people at tech companies", "Startups and teams that value a contemporary look"],
    Page: Modern,
  },
  {
    slug: "compact",
    name: "Compact",
    body: "Dense layout with a skills table. Fits the most experience on a single page.",
    long: "A label-and-value header, a grey summary bar and a skills table near the top. Built to fit a long career on a single page without losing readability.",
    tags: ["Senior people with many roles to show on one page", "Consultants and contractors who list skills first"],
    Page: Compact,
  },
];

/** Three full one-page resumes to choose from. Click one to select it. */
export function ResumeTemplates() {
  const [picked, setPicked] = useState(0);
  return (
    <section id="templates" className="scroll-mt-[120px] border-t px-6 py-10 md:px-10" style={{ borderColor: "var(--border)" }}>
      <Reveal className="mx-auto flex max-w-[720px] flex-col items-center gap-3 text-center">
        <Eyebrow>Resume Templates</Eyebrow>
        <h2 className="display text-[34px] md:text-[46px] xl:text-[52px]" style={{ color: "var(--foreground-strong)" }}>
          Pick a look. Keep it readable.
        </h2>
        <p className="text-[17px] leading-[1.5]" style={{ color: "var(--muted)" }}>
          Every template is a single column with standard headings, so applicant tracking systems can read it.
        </p>
      </Reveal>

      <div className="mx-auto mt-8 grid max-w-[1180px] gap-8 md:grid-cols-3" role="radiogroup" aria-label="Resume template">
        {TEMPLATES.map((t, i) => {
          const on = picked === i;
          return (
            <Reveal key={t.name} delay={i * 0.1} from={i === 0 ? "left" : i === 2 ? "right" : "scale"}>
              <button
                type="button"
                role="radio"
                aria-checked={on}
                aria-label={`${t.name} template`}
                onClick={() => setPicked(i)}
                className="group block w-full cursor-pointer text-left"
              >
                <div
                  className="overflow-hidden rounded-2xl transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_18px_40px_var(--card-hover-shadow)]"
                  style={{
                    border: `1.5px solid ${on ? "var(--accent)" : "var(--border-light)"}`,
                    boxShadow: on ? "0 0 0 3px var(--accent-soft)" : "0 2px 10px var(--card-hover-shadow)",
                  }}
                >
                  <t.Page />
                </div>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <h3 className="text-[22px] font-medium tracking-[-0.01em]" style={{ color: "var(--foreground-strong)" }}>
                    {t.name} Template
                  </h3>
                  {on && (
                    <span className="rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-white" style={{ background: "var(--accent)" }}>
                      Selected
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[15px] leading-[1.5]" style={{ color: "var(--muted)" }}>
                  {t.body}
                </p>
              </button>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-10 flex flex-col items-center gap-2">
        <CtaLink>Create resume</CtaLink>
        <p className="text-[12px]" style={{ color: "var(--accent-dim)" }}>
          Free to start. The person in these samples is fictional.
        </p>
      </Reveal>
    </section>
  );
}
