import { Link } from 'react-router-dom';
import { Wrench } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Alert } from '@/components/ui/alert';

export function BackendStatusBanner() {
  const { isConfigured } = useAuth();
  if (isConfigured) return null;

  return (
    <Alert variant="warning" className="mb-5 rounded-xl border-amber-200/90 bg-amber-50/95">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-xs sm:text-sm">
          <span className="font-semibold">Setup Needed for Live Database & Gemini AI:</span>{' '}
          Your Supabase keys aren’t configured in <code className="rounded bg-amber-100 px-1 py-0.5 text-xs">.env</code> yet.
          Assessments and Official Pathway Comparisons work locally, while Sign In, cloud saving, and real Gemini AI calls require your credentials.
        </div>
        <Link
          to="/settings"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-amber-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-950"
        >
          <Wrench className="h-3.5 w-3.5" />
          Setup Guide
        </Link>
      </div>
    </Alert>
  );
}
