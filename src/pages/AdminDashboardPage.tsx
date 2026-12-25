import { useEffect, useState } from 'react';
import { BarChart3, Eye, FileText, GraduationCap, ShieldCheck, Users } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AppLayout } from '@/components/layout/AppLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Alert } from '@/components/ui/alert';
import { useAuth } from '@/contexts/AuthContext';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import type { AdminStats } from '@/types';

// Clearly labelled DEMONSTRATION DATA — only shown when explicitly previewing the admin layout.
const DEMO_STATS: AdminStats = {
  total_students: 248,
  total_parents: 134,
  completed_assessments: 412,
  total_reports: 189,
  top_categories: [
    { category: 'AI & Software', count: 64 },
    { category: 'Electrical & EV', count: 41 },
    { category: 'Green Energy / Solar', count: 33 },
    { category: 'Healthcare Tech', count: 29 },
    { category: 'Design & Media', count: 22 },
  ],
};

const DEMO_ACTIVITY = [
  { label: 'Mon', assessments: 28, reports: 14 },
  { label: 'Tue', assessments: 35, reports: 19 },
  { label: 'Wed', assessments: 42, reports: 24 },
  { label: 'Thu', assessments: 31, reports: 18 },
  { label: 'Fri', assessments: 48, reports: 27 },
  { label: 'Sat', assessments: 39, reports: 22 },
  { label: 'Sun', assessments: 24, reports: 12 },
];

export function AdminDashboardPage() {
  const { user, profile } = useAuth();
  const [liveStats, setLiveStats] = useState<AdminStats | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showDemoPreview, setShowDemoPreview] = useState(true);

  const isAdmin = profile?.role === 'admin';

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase || !user || !isAdmin) return;
    supabase.rpc('get_admin_platform_stats').then(({ data, error: rpcErr }) => {
      if (rpcErr) setError(rpcErr.message);
      else setLiveStats(data as AdminStats);
    });
  }, [isAdmin, user]);

  const activeStats = isAdmin && liveStats ? liveStats : showDemoPreview ? DEMO_STATS : null;
  const usingDemo = !(isAdmin && liveStats);

  return (
    <AppLayout>
      <PageHeader
        badge={
          usingDemo ? (
            <Badge variant="amber">Demonstration Preview Data</Badge>
          ) : (
            <Badge variant="teal">Live Admin Analytics</Badge>
          )
        }
        title="Admin Dashboard"
        description="Aggregate platform insights covering student registrations, assessment completions, AI report generation, and popular career categories."
        actions={
          !isAdmin ? (
            <Button variant="outline" size="sm" onClick={() => setShowDemoPreview((v) => !v)}>
              <Eye className="h-3.5 w-3.5" />
              {showDemoPreview ? 'Hide Demo Data' : 'Show Demo Data'}
            </Button>
          ) : undefined
        }
      />

      {!isAdmin && (
        <Alert variant="warning" className="mb-5" title="Administrator permissions required for live records">
          {user
            ? `Your current account role is "${profile?.role ?? 'student'}". Only accounts granted role = 'admin' in PostgreSQL can call get_admin_platform_stats(). The charts below are clearly labelled demonstration data for UI walkthrough purposes.`
            : 'Sign in with an administrator account (role = \'admin\' in Supabase profiles table) to view live aggregate metrics. The statistics below are clearly labelled demonstration data only.'}
        </Alert>
      )}

      {error && <Alert variant="error" className="mb-5">{error}</Alert>}

      {activeStats ? (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="p-5">
              <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                <span>Registered Students</span>
                <GraduationCap className="h-4 w-4 text-brand-purple" />
              </div>
              <p className="mt-2 font-display text-3xl font-extrabold text-navy-900">
                {activeStats.total_students}
              </p>
              <p className="mt-1 text-[11px] text-slate-500">
                {usingDemo ? 'Demonstration sample' : 'Live PostgreSQL count'}
              </p>
            </Card>
            <Card className="p-5">
              <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                <span>Parent Accounts</span>
                <Users className="h-4 w-4 text-blue-600" />
              </div>
              <p className="mt-2 font-display text-3xl font-extrabold text-navy-900">
                {activeStats.total_parents}
              </p>
              <p className="mt-1 text-[11px] text-slate-500">Consent-enabled guardians</p>
            </Card>
            <Card className="p-5">
              <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                <span>Completed Assessments</span>
                <BarChart3 className="h-4 w-4 text-teal-600" />
              </div>
              <p className="mt-2 font-display text-3xl font-extrabold text-navy-900">
                {activeStats.completed_assessments}
              </p>
              <p className="mt-1 text-[11px] text-slate-500">Aptitude + interest checks</p>
            </Card>
            <Card className="p-5">
              <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                <span>AI Career Reports</span>
                <FileText className="h-4 w-4 text-indigo-600" />
              </div>
              <p className="mt-2 font-display text-3xl font-extrabold text-navy-900">
                {activeStats.total_reports}
              </p>
              <p className="mt-1 text-[11px] text-slate-500">Generated via Gemini API</p>
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <Card className="lg:col-span-7">
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle>Most Recommended Career Categories</CardTitle>
                  {usingDemo && <Badge variant="amber">Demo Data</Badge>}
                </div>
                <CardDescription>Aggregate category frequency across generated career options.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={activeStats.top_categories} margin={{ top: 10, right: 12, left: -18, bottom: 28 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                      <XAxis dataKey="category" interval={0} angle={-14} textAnchor="end" tick={{ fontSize: 10.5, fill: '#94a3b8' }} />
                      <YAxis tick={{ fontSize: 11, fill: '#64748b' }} />
                      <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                      <Bar dataKey="count" name="Recommendations" fill="#818cf8" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="lg:col-span-5">
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle>Weekly Platform Activity</CardTitle>
                  {usingDemo && <Badge variant="amber">Demo Data</Badge>}
                </div>
                <CardDescription>Illustrative trend of assessments vs generated AI reports.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={DEMO_ACTIVITY} margin={{ top: 10, right: 8, left: -20, bottom: 8 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                      <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#475569' }} />
                      <YAxis tick={{ fontSize: 11, fill: '#64748b' }} />
                      <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                      <Bar dataKey="assessments" name="Assessments" fill="#f5f5f7" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="reports" name="AI Reports" fill="#818cf8" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      ) : (
        <Card className="p-10 text-center space-y-2">
          <ShieldCheck className="mx-auto h-10 w-10 text-slate-400" />
          <p className="font-display text-lg font-bold text-navy-900">Demonstration data hidden</p>
          <p className="text-sm text-slate-600">Sign in as an administrator to view live platform analytics.</p>
        </Card>
      )}
    </AppLayout>
  );
}
