# AI Career Compass

**Live Demo:** https://ai-career-compass-rho.vercel.app

**AI-Enabled Career Counselling and Family Decision-Support Platform for Vocational Education**

Built as a complete, beginner-friendly, full-stack web application for **Smart India Hackathon**. It helps Indian students and their parents explore traditional degrees, polytechnic diplomas, ITI (CTS) trades, NAPS apprenticeships, and NSQF skill certifications together — powered by real **Google Gemini AI** and **Supabase**.

---

## 1. What This Project Does

- Helps students reflect on aptitude (logic, math, problem-solving, communication) and interests (technical, creativity, academic style, work preferences, career goals).
- Sends real student profiles and assessment results to **Google Gemini API** (via secure Supabase Edge Functions) to generate:
  - 3–5 tailored career recommendations with explanations
  - Skill-gap analysis (existing, missing, and recommended skills with priority levels)
  - Personalised Beginner → Intermediate → Advanced learning roadmaps with projects
  - Vocational education suggestions (ITI, Diploma, NAPS, NSQF/SIDH)
  - Family decision-support notes and discussion points
- Provides a **live Gemini AI Career Chatbot** with saved, private conversation history.
- Offers a **consent-based Parent Dashboard** using student share codes (parents only view approved summaries — never private chats).
- Generates a clean, downloadable **PDF Career Report** using `jsPDF`.
- Includes an **Admin Dashboard** (real aggregate RPC for `role = 'admin'`, plus clearly labelled demonstration preview data).

> **Honest Guidance Note:** Assessments are exploratory self-reflection tools (not scientifically validated psychological tests). AI recommendations are guidance for discussion, never guaranteed salaries, placements, or final career decisions.

---

## 2. Technologies Used

| Layer | Technology |
| --- | --- |
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui-style components, Lucide Icons |
| Charts & PDF | Recharts, jsPDF |
| Validation | Zod |
| Backend & DB | Supabase (PostgreSQL, Auth, Row Level Security, Edge Functions) |
| AI | Google Gemini REST API (`generateContent`, server-side only) |
| Deployment | Vercel-ready (`vercel.json` included) |

---

## 3. All 17 Included Pages

1. Landing Page (`/`)
2. Student / Parent Registration (`/register`)
3. Login & Password Reset (`/login`)
4. Student Dashboard (`/dashboard`)
5. Student Profile (`/profile`)
6. Aptitude Assessment (`/assessment/aptitude`)
7. Interest Assessment (`/assessment/interest`)
8. Career Recommendations + Official Pathway Library (`/recommendations`)
9. Career & Pathway Details (`/careers/:id`)
10. Skill Gap Analysis (`/skill-gap`)
11. Personalised Learning Roadmap (`/roadmap`)
12. AI Career Chatbot (`/chat`)
13. Consent-Based Parent Dashboard (`/parent-dashboard`)
14. Student-Parent Career Comparison (`/comparison`)
15. Downloadable Career Report (`/report`)
16. Admin Dashboard (`/admin`)
17. Settings & Setup Guide (`/settings`)

---

## 4. How to Install & Run Locally

1. Open PowerShell in the `AI-Career-Compass` folder.
2. Install packages:
   ```powershell
   npm install
   ```
3. *(Optional for live cloud + AI)* Copy `.env.example` to `.env` and add your Supabase keys (see `ENV_SETUP.md`).
4. Start the local server:
   ```powershell
   npm run dev
   ```
5. Open the URL shown in your terminal (usually `http://localhost:5173`).

---

## 5. How to Configure Supabase & Run Database Migrations

1. Create a free account and new project at [supabase.com](https://supabase.com/).
2. Open **SQL Editor → New Query**.
3. Open `supabase/migrations/001_initial_schema.sql`, copy everything, paste it into the SQL Editor, and click **Run**.
   - This creates all 10 required tables (`profiles`, `assessments`, `assessment_answers`, `career_reports`, `career_options`, `skill_gap_analysis`, `learning_roadmaps`, `roadmap_milestones`, `chat_history`, `parent_student_links`), indexes, triggers, helper RPCs, and Row Level Security policies.
4. Go to **Settings → API** and copy your **Project URL** and **`anon` `public` key** into `.env`.

### Granting Admin Access (Optional)
For security, users cannot pick `admin` during signup. To make your own test account an admin, run this in Supabase SQL Editor after signing up:
```sql
UPDATE public.profiles SET role = 'admin' WHERE email = 'your-email@example.com';
```

---

## 6. How to Configure Real Gemini AI (Edge Functions)

1. Get a free API key from [Google AI Studio](https://aistudio.google.com/).
2. Install the [Supabase CLI](https://supabase.com/docs/guides/cli) and log in:
   ```powershell
   supabase login
   supabase link --project-ref YOUR_PROJECT_REF
   ```
3. Save your Gemini key securely on the server (never in frontend code!):
   ```powershell
   supabase secrets set GEMINI_API_KEY=your_gemini_api_key_here
   ```
4. Deploy both Edge Functions:
   ```powershell
   supabase functions deploy generate-career-report
   supabase functions deploy ai-career-chat
   ```
5. Restart `npm run dev`. Sign up, complete at least one assessment, and click **Generate with Gemini AI**!

---

## 7. How to Deploy to Vercel (Free)

1. Push this project folder to a GitHub repository (`.env` is already ignored in `.gitignore`, so your keys stay safe).
2. Import the repository into [vercel.com](https://vercel.com/).
3. Framework preset: **Vite** (build command: `npm run build`, output directory: `dist`).
4. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel → **Settings → Environment Variables**.
5. Click **Deploy**. `vercel.json` handles SPA page refreshes automatically.
6. **Important for Sign In / Email Links on Vercel:** In **Supabase Dashboard → Authentication → URL Configuration**, set:
   - **Site URL:** `https://your-project-name.vercel.app`
   - **Redirect URLs:** add `https://your-project-name.vercel.app/**` (and keep `http://localhost:5173/**` for local testing).

---

## 8. How Key Features Work (Beginner Explanation)

- **Why Supabase Edge Functions?** If you called Gemini straight from React, anyone could open browser DevTools and steal your API key. Edge Functions act like a small secure helper server between React and Gemini.
- **What is Row Level Security (RLS)?** PostgreSQL rules that ensure Student A can never read Student B's profile, assessments, or private chat history — and parents can only read a student's summary after the student clicks **Approve**.
- **What happens before credentials are added?** The platform stays honest: public pages, both assessments (saved locally in your browser), the official vocational pathway comparison, and printable PDF layout all work, while Login, cloud saving, and AI calls clearly tell you what setup step is needed rather than faking results.
