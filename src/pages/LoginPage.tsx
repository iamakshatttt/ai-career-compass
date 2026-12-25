import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { KeyRound, Loader2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { BrandLogo } from '@/components/common/BrandLogo';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input, Label } from '@/components/ui/input';
import { Alert } from '@/components/ui/alert';

const loginSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
  password: z.string().min(6, 'Please enter your password.'),
});

export function LoginPage() {
  const { signIn, resetPassword, isConfigured } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [resetMode, setResetMode] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);

    if (resetMode) {
      const emailCheck = z.string().trim().email().safeParse(email);
      if (!emailCheck.success) {
        setError('Please enter a valid email address to receive a reset link.');
        return;
      }
      setSubmitting(true);
      const res = await resetPassword(email);
      setSubmitting(false);
      if (res.error) setError(res.error);
      else setInfo('Password reset email sent! Check your inbox for the secure link.');
      return;
    }

    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Please enter valid credentials.');
      return;
    }

    setSubmitting(true);
    const result = await signIn(parsed.data.email, parsed.data.password);
    setSubmitting(false);

    if (result.error) {
      setError(result.error);
      return;
    }
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      <div className="hidden lg:flex lg:w-[44%] bg-navy-mesh p-12 text-white flex-col justify-between">
        <Link to="/">
          <BrandLogo dark />
        </Link>
        <div className="space-y-4">
          <h1 className="font-display text-3xl font-extrabold leading-tight">
            Welcome back to your career compass.
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed max-w-md">
            Pick up right where you left off — review your assessment scores, explore live Gemini AI recommendations, update roadmap milestones, or check family discussion notes.
          </p>
        </div>
        <p className="text-xs text-slate-400">Protected by Supabase Auth & Row Level Security</p>
      </div>

      <div className="flex flex-1 items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md space-y-6">
          <div className="lg:hidden">
            <Link to="/"><BrandLogo /></Link>
          </div>
          <div>
            <h2 className="font-display text-2xl font-extrabold text-navy-900">
              {resetMode ? 'Reset your password' : 'Sign in to your account'}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {resetMode ? (
                'Enter your registered email and we will send a secure reset link.'
              ) : (
                <>
                  New here?{' '}
                  <Link to="/register" className="font-semibold text-brand-purple hover:underline">
                    Create a free account
                  </Link>
                </>
              )}
            </p>
          </div>

          {!isConfigured && (
            <Alert variant="warning" title="Supabase backend not configured yet">
              This login uses real Supabase Authentication (no hardcoded demo logins). Add your project URL and anon key in <code className="text-xs bg-amber-100 px-1 rounded">.env</code>. See{' '}
              <Link to="/settings" className="underline font-semibold">Settings → Setup Guide</Link>.
            </Alert>
          )}

          {error && <Alert variant="error">{error}</Alert>}
          {info && <Alert variant="success">{info}</Alert>}

          <Card className="p-6">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="loginEmail">Email Address</Label>
                <Input
                  id="loginEmail"
                  type="email"
                  placeholder="student@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              {!resetMode && (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="loginPassword">Password</Label>
                    <button
                      type="button"
                      onClick={() => {
                        setResetMode(true);
                        setError(null);
                        setInfo(null);
                      }}
                      className="text-xs font-semibold text-brand-purple hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <Input
                    id="loginPassword"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              )}

              <Button type="submit" variant="brand" className="w-full" size="lg" disabled={submitting}>
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                {resetMode ? (
                  <>
                    <KeyRound className="h-4 w-4" />
                    Send Reset Link
                  </>
                ) : (
                  'Sign In'
                )}
              </Button>

              {resetMode && (
                <button
                  type="button"
                  onClick={() => {
                    setResetMode(false);
                    setError(null);
                    setInfo(null);
                  }}
                  className="w-full text-center text-xs font-semibold text-slate-600 hover:text-navy-900"
                >
                  Back to Sign In
                </button>
              )}
            </form>
          </Card>

          <p className="text-center text-xs text-slate-500">
            Want to explore without signing in first? Try the{' '}
            <Link to="/comparison" className="font-semibold text-navy-900 hover:underline">
              Vocational Pathway Comparison
            </Link>{' '}
            or{' '}
            <Link to="/assessment/aptitude" className="font-semibold text-navy-900 hover:underline">
              Aptitude Self-Check
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
