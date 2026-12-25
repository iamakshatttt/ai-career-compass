# ENV_SETUP.md — Environment Variables Guide

This guide explains every environment variable used by **AI Career Compass** in plain, beginner-friendly language.

> **Security Rule:** NEVER commit `.env`, API keys, or service-role keys to GitHub or share them publicly.

---

## 1. Frontend Variables (`.env` in the project root)

Copy `.env.example` to a new file named `.env` in the root folder:

```powershell
Copy-Item .env.example .env
```

Fill in these two values from **Supabase Dashboard → Settings → API**:

| Variable | Where to find it | Safe in frontend? |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | Supabase Dashboard → Project URL (looks like `https://abcxyz.supabase.co`) | Yes (public URL) |
| `VITE_SUPABASE_ANON_KEY` | Supabase Dashboard → `anon` `public` key | Yes (protected by PostgreSQL Row Level Security) |

---

## 2. Server-Side Secrets (Supabase Edge Functions)

**Do NOT put these in `.env` or any `VITE_` variable.** They belong only in Supabase server-side secrets so nobody can steal them from the browser:

| Secret Name | Purpose | How to get it |
| --- | --- | --- |
| `GEMINI_API_KEY` | Calls the real Google Gemini API | Create a key at [Google AI Studio](https://aistudio.google.com/) |
| `GEMINI_MODEL` *(optional)* | Overrides the default model (`gemini-3.5-flash-lite`) | e.g., `gemini-3.5-flash-lite`, `gemini-3.8-flash`, or any active model shown in Google AI Studio |

Set them using the Supabase CLI:

```powershell
supabase secrets set GEMINI_API_KEY=your_real_gemini_api_key_here
# Optional model override:
supabase secrets set GEMINI_MODEL=gemini-3.5-flash-lite
```

Supabase automatically provides `SUPABASE_URL` and `SUPABASE_ANON_KEY` inside Edge Functions — you do **not** need to set those manually.

---

## 3. Deploying to Vercel

When deploying the frontend to Vercel, open your Vercel project → **Settings → Environment Variables**, and add:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Do **not** add `GEMINI_API_KEY` or `SUPABASE_SERVICE_ROLE_KEY` to Vercel!
