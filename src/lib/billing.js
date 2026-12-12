// Plans shown on the pricing page. Prices and wording live here so they are easy to change.
// Paid plans link to Lemon Squeezy hosted checkout pages. Until a link is set in the environment, the button says "Coming soon".

const FREE_FEATURES = [
  "Free ATS resume check",
  "Upload PDF, DOCX or TXT",
  "Keyword match score and missing keywords",
  "Runs in your browser, nothing is stored",
];

const PRO_FEATURES = [
  "Everything in Free",
  "Live job search across company job boards",
  "Resume tailoring for every job",
  "Resume templates",
  "DOCX and PDF downloads",
  "Saved profile, skills and experience",
];

export const PLANS = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    per: "forever",
    blurb: "Check any resume against any job.",
    features: FREE_FEATURES,
  },
  {
    id: "pro-monthly",
    name: "Pro Monthly",
    price: "$9",
    per: "month",
    blurb: "Find jobs and tailor your resume to each one.",
    features: PRO_FEATURES,
    // Next.js only exposes NEXT_PUBLIC_ variables to the browser when they are written out in full like this.
    checkout: process.env.NEXT_PUBLIC_LS_CHECKOUT_PRO_MONTHLY || "",
  },
  {
    id: "pro-yearly",
    name: "Pro Yearly",
    price: "$79",
    per: "year",
    note: "About $6.58 a month. Save 27%.",
    blurb: "Everything in Pro, at the lowest price.",
    features: PRO_FEATURES,
    highlight: true,
    badge: "Best value",
    checkout: process.env.NEXT_PUBLIC_LS_CHECKOUT_PRO_YEARLY || "",
  },
];
