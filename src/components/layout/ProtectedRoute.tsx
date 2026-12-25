import React from 'react';
import { Link } from 'react-router-dom';
import { Lock, Settings, UserPlus } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading, isConfigured } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="flex items-center gap-3 text-sm font-medium text-slate-600">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-navy-200 border-t-brand-purple" />
          Checking your session...
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <Card className="mx-auto max-w-xl p-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-50 text-navy-900">
          <Lock className="h-6 w-6" />
        </div>
        <h2 className="font-display text-xl font-bold text-navy-900">Sign in required</h2>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
          {isConfigured
            ? 'Please sign in to access your personal career profile, cloud-saved assessments, and live Gemini AI counselling features.'
            : 'This page saves personal data to Supabase and calls secure Gemini AI Edge Functions. Connect your Supabase credentials in .env first (see ENV_SETUP.md), then sign in.'}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/login">
            <Button variant="brand">Sign In</Button>
          </Link>
          <Link to="/register">
            <Button variant="outline">
              <UserPlus className="h-4 w-4" />
              Create Account
            </Button>
          </Link>
          {!isConfigured && (
            <Link to="/settings">
              <Button variant="secondary">
                <Settings className="h-4 w-4" />
                Setup Guide
              </Button>
            </Link>
          )}
        </div>
      </Card>
    );
  }

  return <>{children}</>;
}
