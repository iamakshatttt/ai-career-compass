import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { GraduationCap, Loader2, UserCheck, Users } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { BrandLogo } from '@/components/common/BrandLogo';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input, Label } from '@/components/ui/input';
import { Alert } from '@/components/ui/alert';
import { cn } from '@/lib/utils';

const registerSchema = z
  .object({
    fullName: z.string().trim().min(2, 'Please enter your full name (at least 2 characters).'),
    email: z.string().trim().email('Please enter a valid email address.'),
    password: z.string().min(8, 'Password must be at least 8 characters long.'),
    confirmPassword: z.string(),
    role: z.enum(['student', 'parent']),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  });

export function RegisterPage() {
  const { signUp, isConfigured } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<'student' | 'parent'>('student');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const parsed = registerSchema.safeParse({ fullName, email, password, confirmPassword, role });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Please check the form details.');
      return;
    }

    setSubmitting(true);
    const result = await signUp({
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      password: parsed.data.password,
      role: parsed.data.role,
    });
    setSubmitting(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    if (result.needsEmailVerification) {
      setSuccess(
        'Account created! Please check your email inbox to verify your account, then sign in.'
      );
    } else {
      navigate(role === 'parent' ? '/parent-dashboard' : '/profile');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      {/* Left Brand Panel */}
      <div className="hidden lg:flex lg:w-[44%] bg-navy-mesh p-12 text-white flex-col justify-between">
        <Link to="/">
          <BrandLogo dark />
        </Link>
        <div className="space-y-4">
          <h1 className="font-display text-3xl font-extrabold leading-tight">
            Build a confident career plan together.
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed max-w-md">
            Create a free student or parent account to save assessments securely in PostgreSQL, unlock live Google Gemini career counselling, and share insights with consent.
          </p>
          <div className="space-y-2.5 pt-2 text-xs text-slate-200">
            <div className="flex items-center gap-2"><UserCheck className="h-4 w-4 text-teal-300" /> Secure Supabase Authentication & RLS</div>
            <div className="flex items-center gap-2"><GraduationCap className="h-4 w-4 text-sky-300" /> Degree, Diploma, ITI & NAPS pathways</div>
            <div className="flex items-center gap-2"><Users className="h-4 w-4 text-indigo-300" /> Parents view only what students approve</div>
          </div>
        </div>
        <p className="text-xs text-slate-400">AI-Enabled Career & Vocational Guidance</p>
      </div>

      {/* Form Panel */}
      <div className="flex flex-1 items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md space-y-6">
          <div className="lg:hidden">
            <Link to="/"><BrandLogo /></Link>
          </div>
          <div>
            <h2 className="font-display text-2xl font-extrabold text-navy-900">Create your account</h2>
            <p className="mt-1 text-sm text-slate-600">
              Already registered?{' '}
              <Link to="/login" className="font-semibold text-brand-purple hover:underline">
                Sign in here
              </Link>
            </p>
          </div>

          {!isConfigured && (
            <Alert variant="warning" title="Supabase credentials not connected yet">
              Registration connects directly to Supabase Auth (no fake accounts). Please add your Supabase keys in <code className="text-xs bg-amber-100 px-1 rounded">.env</code> first. See{' '}
              <Link to="/settings" className="underline font-semibold">Settings → Setup Guide</Link>.
            </Alert>
          )}

          {error && <Alert variant="error">{error}</Alert>}
          {success && <Alert variant="success">{success}</Alert>}

          <Card className="p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Role Selection */}
              <div className="space-y-2">
                <Label>I am registering as a</Label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setRole('student')}
                    className={cn(
                      'flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-semibold transition-all',
                      role === 'student'
                        ? 'border-brand-purple bg-indigo-50 text-brand-purple ring-2 ring-brand-purple/20'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    )}
                  >
                    <GraduationCap className="h-4 w-4" />
                    Student
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('parent')}
                    className={cn(
                      'flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-semibold transition-all',
                      role === 'parent'
                        ? 'border-brand-purple bg-indigo-50 text-brand-purple ring-2 ring-brand-purple/20'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    )}
                  >
                    <Users className="h-4 w-4" />
                    Parent / Guardian
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  placeholder="e.g., Aarav Sharma"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="student@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="At least 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>

              <Button type="submit" variant="brand" className="w-full" size="lg" disabled={submitting}>
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                Create {role === 'parent' ? 'Parent' : 'Student'} Account
              </Button>
            </form>
          </Card>

          <p className="text-center text-xs text-slate-500">
            By registering, you stay in full control of your data. Students choose whether to share summaries with parents.
          </p>
        </div>
      </div>
    </div>
  );
}
