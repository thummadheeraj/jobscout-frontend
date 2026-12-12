<div align="center">

<img src="docs/brand/banner.png" alt="JobScout: the best resume is tailored, not generic" width="100%" />

<br /><br />

<img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-ff4200?style=for-the-badge&labelColor=26251d&color=ff4200&logo=nextdotjs&logoColor=white" />
<img alt="React 19" src="https://img.shields.io/badge/React-19-ff4200?style=for-the-badge&labelColor=26251d&color=ff4200&logo=react&logoColor=white" />
<img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind%20CSS-4-ff4200?style=for-the-badge&labelColor=26251d&color=ff4200&logo=tailwindcss&logoColor=white" />
<img alt="Supabase Auth and Postgres" src="https://img.shields.io/badge/Supabase-Auth%20and%20Postgres-ff4200?style=for-the-badge&labelColor=26251d&color=ff4200&logo=supabase&logoColor=white" />
<img alt="FastAPI Python backend" src="https://img.shields.io/badge/FastAPI-Python%20backend-ff4200?style=for-the-badge&labelColor=26251d&color=ff4200&logo=fastapi&logoColor=white" />
<img alt="License MIT" src="https://img.shields.io/badge/License-MIT-ff4200?style=for-the-badge&labelColor=26251d&color=ff4200" />

<br />

**Find fresh jobs, check your resume against any posting, and tailor it to each one without inventing a single fact.**

</div>

---

<img src="docs/brand/logo.png" alt="JobScout logo" width="44" align="left" />

JobScout is a full-stack web app for job seekers. It pulls open roles from company job boards, scores a resume against a job description, and rewrites the resume for that job. The rewrite is checked against the original, so it can reword what is true but cannot add skills, numbers or employers that were never there.

> [!NOTE]
> This repository is the **frontend** (Next.js). The API, scraper and database schema live in the companion repository, [jobscout-backend](https://github.com/dheerajreddy111/jobscout-backend).

<div align="center">
  <img src="docs/screenshots/landing.png" alt="JobScout landing page" width="92%" />
</div>

## 🟠 What it does

| Feature | What the user gets |
|---|---|
| **Job search** | Thousands of recent roles from 8 sources (Greenhouse, Lever, Ashby, Workday, SmartRecruiters, Workable, RemoteOK, Arbeitnow), with search and filters for date, type, level and source |
| **ATS check** | A keyword match score, missing keywords by category, and a years-of-experience check. It runs in the browser, so the resume never leaves the device |
| **Resume tailoring** | The resume reordered and reworded for one job, with a list of anything the fact check removed |
| **Exports** | Single-column DOCX and PDF in three templates (Classic, Modern, Compact) |
| **Plans** | Free (ATS check) and Pro (everything else), enforced in both the frontend and the API |

### Screens

| Jobs, with search and filters | Pricing |
|---|---|
| ![Jobs list with filters](docs/screenshots/jobs.png) | ![Pricing page](docs/screenshots/pricing.png) |

<div align="center">
  <img src="docs/screenshots/templates.png" alt="Resume templates" width="92%" />
</div>

## 🧱 Tech stack

| Layer | Tools |
|---|---|
| Frontend (this repo) | Next.js 16 (App Router), React 19, Tailwind CSS 4, Framer Motion |
| Backend ([jobscout-backend](https://github.com/dheerajreddy111/jobscout-backend)) | Python 3.11, FastAPI, Pydantic, httpx, pytest |
| Data and auth | Supabase (Postgres, Row Level Security, Auth) |
| Documents in the browser | pdf.js and Mammoth, to read PDF and DOCX uploads without a server |

## 🔗 How it fits together

```
Browser (this repo)
  |-- free ATS check: runs fully in the browser, no server call
  |-- Supabase Auth: sign up, log in, session cookies
  '-- signed-in pages --> FastAPI backend (Bearer token from Supabase)
                            |-- verifies the token and the user's plan
                            |-- jobs, tailoring with a fact check, DOCX and PDF export
                            '-- scraper: 8 sources -> normalise -> filter -> de-duplicate -> store
```

## ✨ Frontend highlights

- **A private ATS check.** Keyword scoring and PDF or DOCX reading both run in the browser, so a visitor's resume is never uploaded. The same algorithm exists in Python in the backend, and tests pin the two to identical results.
- **Plan-aware routing.** A request proxy checks the session and the user's plan before a page renders. Free users are sent to an upgrade page for Pro features, and the API checks the plan again on every request.
- **One standard resume.** A user uploads a resume once. Only its text is stored, cleaned and capped at 30,000 characters, and both tailoring and the ATS check start from it.
- **Accessible by default.** Visible keyboard focus, 44px touch targets, labelled controls, live regions for results, and animations that respect the reduced-motion setting.
- **Honest claims.** Statistics on the landing page link to their sources, and sample resumes are labelled as fictional.

## 💻 Run it locally

You need Node.js 20+, a free Supabase project, and the backend running (see [jobscout-backend](https://github.com/thummadheeraj/jobscout-backend)).

```bash
npm install
cp .env.example .env.local   # Supabase URL, publishable key, API URL
npm run dev
```

Open http://localhost:3000. The public pages and the free ATS check work without the backend.

## 🚀 Deploy to Vercel

1. In Vercel, click **Add New > Project** and import this repository. Vercel detects Next.js, so leave the build settings as they are.
2. Under **Environment Variables**, add the names from `.env.example`:

   | Name | Value |
   |---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL, with no `/rest/v1` on the end |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | The Supabase publishable (anon) key. Never the secret key |
   | `NEXT_PUBLIC_SITE_URL` | The site's public address, for example `https://your-app.vercel.app` |
   | `NEXT_PUBLIC_API_URL` | The deployed backend's `https` address |

3. Deploy. Then, in Supabase under **Authentication > URL Configuration**, set **Site URL** to the site's address and add `<site address>/auth/callback` to **Redirect URLs**.
4. On the backend, add the site's address to `CORS_ORIGINS`.
5. Redeploy if you change an environment variable: these values are built into the site at build time.

The public pages and the free ATS check work as soon as step 2 is done. Sign-in needs step 3, and Jobs, Tailor and resume upload need the backend deployed.

## 🗺️ Routes

| Route | Who | Purpose |
|---|---|---|
| `/` | Public | Landing page |
| `/ats` | Public | Free ATS check, runs in the browser |
| `/templates`, `/templates/[slug]` | Public | Resume templates |
| `/pricing` | Public | Plans |
| `/login`, `/signup`, `/auth/callback` | Public | Supabase email sign-in |
| `/onboarding` | Signed in | First login: details, skills, resume |
| `/ats-check` | Free and Pro | ATS check using the saved resume |
| `/profile`, `/billing`, `/upgrade` | Free and Pro | Profile, plan, upgrade prompt |
| `/jobs`, `/tailor`, `/resume-templates` | Pro | Job search, tailoring, templates |

Page access is decided in `src/utils/supabase/session.js`.

## 📌 Project status

> [!TIP]
> **Done:** the frontend, the backend, the scraper, the database schema, Free and Pro locking, and exports.

> [!WARNING]
> **Not built yet:** billing (the paid plan buttons say "Coming soon") and monitoring. The project runs locally and is not deployed yet.

## 📝 Notes

- Company logos on the landing page belong to their owners and are shown only to name the job sources. No affiliation is implied.
- Resume samples in the templates use a fictional person.

## 📄 License

[MIT](LICENSE) © 2026 Dheeraj Reddy Thumma

<div align="center">
  <img src="docs/brand/logo.png" alt="" width="28" /><br />
  <sub>Built with Next.js, FastAPI and Supabase.</sub>
</div>
