// Keyword matching, run in the browser. It estimates keyword coverage; real applicant tracking systems differ.
// Each entry is a list of spellings that count as the same keyword (acronym + full term).

export const CATEGORIES = {
  "Languages": [
    ["python"], ["javascript", "js"], ["typescript", "ts"], ["java"], ["c++"], ["c#"], ["go", "golang"], ["rust"], ["ruby"], ["php"], ["swift"], ["kotlin"], ["scala"], ["sql"], ["bash", "shell"], ["r"], ["html"], ["css"],
  ],
  "Frameworks": [
    ["react", "reactjs"], ["next.js", "nextjs"], ["node.js", "nodejs", "node"], ["express"], ["django"], ["flask"], ["fastapi"], ["spring", "spring boot"], ["angular"], ["vue", "vue.js"], [".net", "dotnet"], ["rails", "ruby on rails"], ["tailwind", "tailwind css"], ["graphql"],
  ],
  "Cloud & DevOps": [
    ["aws", "amazon web services"], ["azure"], ["gcp", "google cloud"], ["docker"], ["kubernetes", "k8s"], ["terraform"], ["ci/cd", "continuous integration", "continuous delivery"], ["jenkins"], ["github actions"], ["linux"], ["git"], ["ansible"], ["monitoring"], ["serverless"],
  ],
  "Databases": [
    ["postgresql", "postgres"], ["mysql"], ["mongodb", "mongo"], ["redis"], ["dynamodb"], ["elasticsearch"], ["snowflake"], ["bigquery"], ["kafka"], ["spark"], ["airflow"], ["data warehouse", "data warehousing"], ["etl"], ["nosql"],
  ],
  "AI & Data": [
    ["machine learning", "ml"], ["deep learning"], ["nlp", "natural language processing"], ["pytorch"], ["tensorflow"], ["scikit-learn", "sklearn"], ["llm", "large language models", "large language model"], ["generative ai", "genai"], ["computer vision"], ["data analysis", "data analytics"], ["statistics", "statistical"], ["a/b testing", "ab testing"], ["pandas"], ["tableau"], ["power bi"],
  ],
  "APIs & Architecture": [
    ["rest", "restful", "rest api", "rest apis"], ["api", "apis"], ["microservices", "microservice"], ["system design"], ["distributed systems"], ["scalability", "scalable"], ["testing", "unit testing"], ["agile", "scrum"], ["code review", "code reviews"], ["oauth"], ["security"], ["performance optimization"],
  ],
  "Soft skills": [
    ["communication", "communicate"], ["collaboration", "collaborate", "cross-functional"], ["leadership", "lead", "led", "leading"], ["mentoring", "mentor", "mentored"], ["problem solving", "problem-solving"], ["ownership"], ["stakeholders", "stakeholder"], ["project management"], ["time management"], ["adaptability"], ["analytical"],
  ],
};

const STOP = new Set(
  `a about above across after again all also am an and any are as at be because been before being between both but by can could did do does doing down during each few for from further had has have having he her here hers him his how i if in into is it its just may me more most must my no nor not now of off on once only or other our out over own same she should so some such than that the their them then there these they this those through to too under until up us very was we were what when where which while who whom why will with would you your
  ability able apply applicant applicants candidate candidates company role roles job jobs work working team teams looking join including include includes etc plus new strong years year experience experienced responsibilities requirements required preferred ideal opportunity benefits position need needs want wants like using use used building build help helps across within ensure ensuring best great good well high low part full time day days week make makes making get getting take takes way ways every per across seeking`.split(/\s+/),
);

const norm = (t) => t.toLowerCase().replace(/[‘’]/g, "'");
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");

/** Whole-term match: not glued to other letters or digits, so "java" does not match "javascript". */
function countTerm(text, term) {
  const re = new RegExp(`(?<![a-z0-9+#.])${esc(term)}(?![a-z0-9+#]|\\.[a-z0-9])`, "g");
  return (text.match(re) || []).length;
}

const countAny = (text, variants) => variants.reduce((n, v) => n + countTerm(text, v), 0);

// ── Years of experience ──
const NUM_WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
const YEARS_RE = /\b(\d{1,2}|one|two|three|four|five|six|seven|eight|nine|ten)\s*\+?\s*(?:(?:-|–|to)\s*\d{1,2}\s*\+?\s*)?(?:years?|yrs?)\b/g;
const MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
const POINT = "(?:(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\.?\\s+|(\\d{1,2})/)?((?:19|20)\\d{2})";
const RANGE_RE = new RegExp(`${POINT}\\s*(?:-|–|—|to)\\s*(?:${POINT}|(present|current|now|ongoing))`, "g");
const SECTION_END = /^\s*(education|projects?|skills|technical skills|certifications?|awards|publications|languages|interests|references|summary|profile)\s*:?\s*$/m;

const ABOUT_WORK = /experience|\bexp\b|background|working|\bwork\b|professional|industry/;
const MINIMUM = /minimum|at least|\bmin\b/;

/**
 * "N years" mentions that are about work experience, as numbers. "3-5 years" counts as 3.
 * A mention counts when words like "experience" follow it or "minimum" precedes it, so "10 years in business"
 * is ignored. If none qualify, every mention is returned instead of nothing.
 */
function yearMentions(text) {
  const all = [];
  const aboutWork = [];
  for (const m of text.matchAll(YEARS_RE)) {
    const n = NUM_WORDS[m[1]] ?? parseInt(m[1], 10);
    if (!(n > 0 && n <= 40)) continue;
    all.push(n);
    // Look only inside the same sentence, so a later sentence about experience does not count.
    const after = text.slice(m.index + m[0].length, m.index + m[0].length + 60).split(/[.!?;\n]/)[0];
    const before = text.slice(Math.max(0, m.index - 30), m.index).split(/[.!?;\n]/).pop();
    if (ABOUT_WORK.test(after) || MINIMUM.test(before)) aboutWork.push(n);
  }
  return aboutWork.length ? aboutWork : all;
}

/** Years covered by the date ranges in the Experience section, without double counting overlapping jobs. */
function yearsFromDates(text, now) {
  const start = text.search(/^\s*(?:work |professional |relevant )?(?:experience|employment(?: history)?|work history)\s*:?\s*$/m);
  if (start < 0) return null;
  let section = text.slice(start).replace(/^.*\n/, "");
  const end = section.search(SECTION_END);
  if (end >= 0) section = section.slice(0, end);

  const nowMonths = now.getFullYear() * 12 + now.getMonth();
  const spans = [];
  for (const m of section.matchAll(RANGE_RE)) {
    const from = parseInt(m[3], 10) * 12 + (m[1] ? MONTHS[m[1]] : m[2] ? Math.min(11, parseInt(m[2], 10) - 1) : 0);
    // An end with no month counts through December, so "2018 - 2020" is three calendar years of work at most.
    const to = m[7] ? nowMonths : parseInt(m[6], 10) * 12 + (m[4] ? MONTHS[m[4]] : m[5] ? Math.min(11, parseInt(m[5], 10) - 1) : 11);
    if (to >= from && from <= nowMonths) spans.push([from, Math.min(to, nowMonths)]);
  }
  if (!spans.length) return null;
  spans.sort((a, b) => a[0] - b[0]);
  let months = 0;
  let [curFrom, curTo] = spans[0];
  for (const [f, t] of spans.slice(1)) {
    if (f <= curTo + 1) curTo = Math.max(curTo, t);
    else {
      months += curTo - curFrom + 1;
      [curFrom, curTo] = [f, t];
    }
  }
  months += curTo - curFrom + 1;
  return Math.round((months / 12) * 10) / 10;
}

/**
 * Does the job ask for a number of years, and does the resume show that many?
 * Returns null when the job states no requirement, else { required, found, meets }.
 * `found` is the larger of what the resume says ("6 years of experience") and what its job dates add up to;
 * it is null, and so is `meets`, when the resume gives neither.
 */
export function checkExperience(resume, job, now = new Date()) {
  const asked = yearMentions(norm(job));
  if (!asked.length) return null;
  const required = Math.max(...asked);
  const r = norm(resume);
  const stated = yearMentions(r);
  const dated = yearsFromDates(r, now);
  const candidates = [...stated, ...(dated === null ? [] : [dated])];
  const found = candidates.length ? Math.max(...candidates) : null;
  return { required, found, meets: found === null ? null : found >= required };
}

/** Returns { score, categories:[{name,matched,total,pct}], matched, missing, total, experience } */
export function checkResume(resume, job) {
  const r = norm(resume);
  const j = norm(job);
  const found = [];
  const used = new Set();

  for (const [category, entries] of Object.entries(CATEGORIES)) {
    for (const variants of entries) {
      const n = countAny(j, variants);
      if (!n) continue;
      variants.forEach((v) => used.add(v));
      found.push({ category, label: variants[0], n, hit: countAny(r, variants) > 0 });
    }
  }

  // Frequent plain words that are not in the dictionaries, so unusual skills still count.
  const words = (j.match(/[a-z][a-z0-9+#-]{2,}/g) || []).filter((w) => !STOP.has(w) && !used.has(w));
  const freq = new Map();
  for (const w of words) freq.set(w, (freq.get(w) || 0) + 1);
  const extra = [...freq.entries()].filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]).slice(0, 8);
  for (const [w, n] of extra) found.push({ category: "Other", label: w, n, hit: countTerm(r, w) > 0 });

  const byCat = new Map();
  let hit = 0;
  let all = 0;
  for (const k of found) {
    const w = Math.min(k.n, 3);
    all += w;
    if (k.hit) hit += w;
    const c = byCat.get(k.category) || { name: k.category, matched: 0, total: 0, w: 0, wHit: 0 };
    c.total += 1;
    c.w += w;
    if (k.hit) {
      c.matched += 1;
      c.wHit += w;
    }
    byCat.set(k.category, c);
  }

  return {
    score: all ? Math.round((hit / all) * 100) : 0,
    categories: [...byCat.values()].map((c) => ({ name: c.name, matched: c.matched, total: c.total, pct: Math.round((c.wHit / c.w) * 100) })),
    matched: found.filter((k) => k.hit).map((k) => k.label),
    missing: found.filter((k) => !k.hit).sort((a, b) => b.n - a.n).map((k) => k.label),
    total: found.length,
    experience: checkExperience(resume, job),
  };
}
