import { useState } from 'react';
import { CheckCircle2, Database, KeyRound, LogOut, Sparkles, Trash2, XCircle } from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert } from '@/components/ui/alert';
import { useAuth } from '@/contexts/AuthContext';
import { getSupabaseConfigInfo } from '@/lib/supabase';

export function SettingsPage() {
  const { user, profile, signOut, resetPassword } = useAuth();
  const config = getSupabaseConfigInfo();
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handlePasswordReset = async () => {
    if (!user?.email) return;
    setStatusMsg(null);
    const res = await resetPassword(user.email);
    setStatusMsg(
      res.error
        ? { type: 'error', text: res.error }
        : { type: 'success', text: `Password reset link sent to ${user.email}.` }
    );
  };

  const handleClearLocalDrafts = () => {
    localStorage.removeItem('career_compass_draft_v1_aptitude');
    localStorage.removeItem('career_compass_draft_v1_interest');
    setStatusMsg({ type: 'success', text: 'Local browser assessment drafts cleared.' });
  };

  return (
    <AppLayout>
      <PageHeader
        badge={<Badge variant="navy">Configuration & Account</Badge>}
        title="Settings & Backend Setup Guide"
        description="Check your live Supabase & Gemini AI connection status, manage your account, or follow the beginner-friendly setup checklist."
      />

      {statusMsg && (
        <Alert variant={statusMsg.type} className="mb-5">
          {statusMsg.text}
        </Alert>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Status Checker */}
        <Card className="lg:col-span-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5 text-brand-purple" />
              Connection Status
            </CardTitle>
            <CardDescription>Keys are checked safely without exposing any secret values.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {[
              { label: 'VITE_SUPABASE_URL configured', ok: config.hasUrl },
              { label: 'VITE_SUPABASE_ANON_KEY configured', ok: config.hasAnonKey },
              { label: 'Authenticated User Session', ok: Boolean(user) },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3"
              >
                <span className="font-medium text-navy-900 text-xs sm:text-sm">{row.label}</span>
                {row.ok ? (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-teal-700">
                    <CheckCircle2 className="h-4 w-4" /> Connected
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700">
                    <XCircle className="h-4 w-4" /> Needed
                  </span>
                )}
              </div>
            ))}
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-600 leading-relaxed flex gap-2">
              <Sparkles className="h-4 w-4 text-brand-purple shrink-0 mt-0.5" />
              <span>
                <strong>Gemini API Key security:</strong> <code className="bg-slate-200/70 px-1 rounded">GEMINI_API_KEY</code> is stored <strong>strictly server-side</strong> inside Supabase Edge Function secrets — never inside browser frontend code.
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Account Controls */}
        <Card className="lg:col-span-6">
          <CardHeader>
            <CardTitle>Account & Data Controls</CardTitle>
            <CardDescription>Manage your login session and locally saved drafts.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {user ? (
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm space-y-1">
                <p className="font-bold text-navy-900">{profile?.full_name || 'Account'}</p>
                <p className="text-slate-600 text-xs">{user.email}</p>
                <Badge variant="navy" className="mt-1 capitalize">{profile?.role || 'student'}</Badge>
              </div>
            ) : (
              <p className="text-sm text-slate-600">You are not signed in right now.</p>
            )}

            <div className="flex flex-wrap gap-2.5">
              {user && (
                <>
                  <Button variant="outline" size="sm" onClick={handlePasswordReset}>
                    <KeyRound className="h-4 w-4" /> Send Password Reset Email
                  </Button>
                  <Button variant="destructive" size="sm" onClick={signOut}>
                    <LogOut className="h-4 w-4" /> Sign Out
                  </Button>
                </>
              )}
              <Button variant="secondary" size="sm" onClick={handleClearLocalDrafts}>
                <Trash2 className="h-4 w-4" /> Clear Local Drafts
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Beginner-Friendly Setup Checklist */}
        <Card className="lg:col-span-12">
          <CardHeader>
            <CardTitle>Beginner-Friendly Setup Checklist (No Coding Experience Needed)</CardTitle>
            <CardDescription>Follow these 6 simple steps to connect the live database and Gemini AI backend.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 text-xs leading-relaxed">
            {[
              {
                step: '1. Create a Free Supabase Project',
                body: 'Visit supabase.com, click New Project, choose a name and region (e.g., Mumbai / South Asia).',
              },
              {
                step: '2. Run the SQL Migration Script',
                body: 'Open Supabase Dashboard → SQL Editor → New Query. Copy everything from supabase/migrations/001_initial_schema.sql and click Run.',
              },
              {
                step: '3. Create Your .env File',
                body: 'Copy .env.example to .env and paste your Project URL and anon public key from Supabase → Settings → API.',
              },
              {
                step: '4. Get a Gemini API Key',
                body: 'Visit Google AI Studio (aistudio.google.com) and create a free API key. Never paste it into frontend code or Git.',
              },
              {
                step: '5. Deploy Edge Functions & Secret',
                body: 'Run: supabase secrets set GEMINI_API_KEY=your_key and deploy both functions: supabase functions deploy generate-career-report && supabase functions deploy ai-career-chat.',
              },
              {
                step: '6. Restart & Demonstrate!',
                body: 'Restart npm run dev. Sign up, take both assessments, and watch real Gemini AI populate your recommendations, skills, roadmap, chatbot, and PDF report!',
              },
            ].map((item) => (
              <div key={item.step} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
                <p className="font-display text-sm font-bold text-navy-900">{item.step}</p>
                <p className="text-slate-600">{item.body}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
