import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Bot,
  Brain,
  CheckCircle2,
  Circle,
  FileDown,
  GitCompare,
  Heart,
  Loader2,
  Map,
  Sparkles,
  User,
  Users,
} from 'lucide-react';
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
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert } from '@/components/ui/alert';
import { useAuth } from '@/contexts/AuthContext';
import { useCareerData } from '@/contexts/CareerDataContext';

export function DashboardPage() {
  const { user, profile } = useAuth();
  const {
    aptitudeAssessment,
    interestAssessment,
    latestReport,
    careerOptions,
    skillGaps,
    milestones,
    generatingAI,
    aiError,
    generateReport,
  } = useCareerData();

  const profileComplete = Boolean(profile?.full_name && profile?.education_level && profile?.career_goals);
  const aptComplete = Boolean(aptitudeAssessment?.status === 'completed');
  const intComplete = Boolean(interestAssessment?.status === 'completed');
  const reportReady = Boolean(latestReport && careerOptions.length > 0);

  const completedSteps = [profileComplete, aptComplete, intComplete, reportReady].filter(Boolean).length;
  const journeyPercent = Math.round((completedSteps / 4) * 100);

  const completedMilestones = milestones.filter((m) => m.is_completed).length;
  const roadmapPercent =
    milestones.length > 0 ? Math.round((completedMilestones / milestones.length) * 100) : 0;

  const missingHighPriority = skillGaps.filter((s) => s.gap_status !== 'existing' && s.priority === 'high').length;

  const chartData = [
    ...Object.entries(aptitudeAssessment?.domain_scores ?? {}).map(([name, score]) => ({
      name: name.length > 14 ? `${name.slice(0, 12)}…` : name,
      fullName: name,
      score,
      type: 'Aptitude',
    })),
    ...Object.entries(interestAssessment?.domain_scores ?? {}).map(([name, score]) => ({
      name: name.length > 14 ? `${name.slice(0, 12)}…` : name,
      fullName: name,
      score,
      type: 'Interest',
    })),
  ];

  return (
    <AppLayout>
      <PageHeader
        badge={<Badge variant="purple">Student Workspace</Badge>}
        title={`Welcome${profile?.full_name ? `, ${profile.full_name.split(' ')[0]}` : ''}`}
        description="Track your career exploration progress, review assessment insights, and launch live Gemini AI guidance tailored to your profile."
        actions={
          <div className="flex flex-wrap gap-2">
            <Link to="/chat">
              <Button variant="outline">
                <Bot className="h-4 w-4 text-brand-purple" />
                Ask AI Counsellor
              </Button>
            </Link>
            <Button
              variant="brand"
              disabled={generatingAI || (!aptComplete && !intComplete)}
              onClick={() => generateReport()}
            >
              {generatingAI ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="h-4 w-4" />
              )}
              {reportReady ? 'Regenerate AI Report' : 'Generate AI Report'}
            </Button>
          </div>
        }
      />

      {aiError && (
        <Alert variant="error" className="mb-5" title="Could not generate AI report">
          {aiError}
        </Alert>
      )}

      {/* Top KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <Card className="p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Journey Readiness</span>
            <Sparkles className="h-4 w-4 text-brand-purple" />
          </div>
          <p className="mt-2 font-display text-2xl font-extrabold text-navy-900">{journeyPercent}%</p>
          <Progress value={journeyPercent} className="mt-3 h-2" />
          <p className="mt-2 text-xs text-slate-500">{completedSteps} of 4 core steps done</p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Career Matches</span>
            <Brain className="h-4 w-4 text-blue-600" />
          </div>
          <p className="mt-2 font-display text-2xl font-extrabold text-navy-900">
            {careerOptions.length || '—'}
          </p>
          <p className="mt-2 text-xs text-slate-500">
            {reportReady ? 'Generated via Gemini API' : 'Complete assessments to generate'}
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>High-Priority Skills</span>
            <BarChart3 className="h-4 w-4 text-amber-600" />
          </div>
          <p className="mt-2 font-display text-2xl font-extrabold text-navy-900">
            {skillGaps.length ? missingHighPriority : '—'}
          </p>
          <p className="mt-2 text-xs text-slate-500">
            {skillGaps.length ? `${skillGaps.length} total skills mapped` : 'Available after AI analysis'}
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Roadmap Progress</span>
            <Map className="h-4 w-4 text-teal-600" />
          </div>
          <p className="mt-2 font-display text-2xl font-extrabold text-navy-900">
            {milestones.length ? `${roadmapPercent}%` : '—'}
          </p>
          <p className="mt-2 text-xs text-slate-500">
            {milestones.length
              ? `${completedMilestones}/${milestones.length} milestones completed`
              : 'Unlocks with your AI report'}
          </p>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Readiness Checklist */}
        <Card className="lg:col-span-5">
          <CardHeader>
            <CardTitle>Your Exploration Checklist</CardTitle>
            <CardDescription>Complete these steps for personalised Gemini AI guidance.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              {
                title: 'Complete Student Profile',
                desc: 'Stream, skills, budget tier & career goals',
                done: profileComplete,
                to: '/profile',
                icon: <User className="h-4 w-4" />,
              },
              {
                title: 'Aptitude Self-Check',
                desc: '12 questions on logic, math & problem-solving',
                done: aptComplete,
                to: '/assessment/aptitude',
                icon: <Brain className="h-4 w-4" />,
              },
              {
                title: 'Interest Reflection',
                desc: '12 questions on interests & work preferences',
                done: intComplete,
                to: '/assessment/interest',
                icon: <Heart className="h-4 w-4" />,
              },
              {
                title: 'Generate AI Career Report',
                desc: user
                  ? 'Real Gemini analysis saved to PostgreSQL'
                  : 'Sign in + connect Supabase to run Gemini AI',
                done: reportReady,
                to: '/recommendations',
                icon: <Sparkles className="h-4 w-4" />,
              },
            ].map((step) => (
              <Link
                key={step.title}
                to={step.to}
                className="flex items-start gap-3 rounded-xl border border-slate-200/80 p-3.5 transition-all hover:border-brand-purple/40 hover:bg-indigo-50/30"
              >
                {step.done ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
                ) : (
                  <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-300" />
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-navy-900">{step.title}</p>
                  <p className="text-xs text-slate-500">{step.desc}</p>
                </div>
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-400" />
              </Link>
            ))}
          </CardContent>
        </Card>

        {/* Assessment Score Chart */}
        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle>Self-Check Signal Snapshot</CardTitle>
            <CardDescription>
              Indicative strengths across aptitude and interest areas (exploratory tool, not a clinical psychometric test).
            </CardDescription>
          </CardHeader>
          <CardContent>
            {chartData.length > 0 ? (
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 8, right: 12, left: -18, bottom: 24 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                    <XAxis
                      dataKey="name"
                      tick={{ fontSize: 11, fill: '#475569' }}
                      angle={-18}
                      textAnchor="end"
                      interval={0}
                    />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748b' }} />
                    <Tooltip
                      formatter={(value: number) => [`${value}/100`, 'Signal Score']}
                      labelFormatter={(_label, payload) => payload?.[0]?.payload?.fullName ?? ''}
                      contentStyle={{
                        borderRadius: '12px',
                        border: '1px solid #e2e8f0',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="score" radius={[6, 6, 0, 0]} fill="#f5c518" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="flex h-56 flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-6 text-center">
                <Brain className="h-8 w-8 text-slate-400 mb-2" />
                <p className="text-sm font-semibold text-navy-900">No assessment signals yet</p>
                <p className="mt-1 text-xs text-slate-500 max-w-sm">
                  Take the Aptitude or Interest Check to visualize your balanced scores right here.
                </p>
                <div className="mt-4 flex gap-2">
                  <Link to="/assessment/aptitude">
                    <Button size="sm" variant="default">Start Aptitude</Button>
                  </Link>
                  <Link to="/assessment/interest">
                    <Button size="sm" variant="outline">Start Interest</Button>
                  </Link>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recommendations Preview & Quick Actions */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-8">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Top Career Recommendations</CardTitle>
              <CardDescription>
                {reportReady
                  ? `Latest AI analysis powered by ${latestReport?.model_used || 'Gemini API'}`
                  : 'Generate your AI report to view 3–5 personalized career pathways.'}
              </CardDescription>
            </div>
            <Link to="/recommendations" className="text-xs font-semibold text-brand-purple hover:underline">
              View All
            </Link>
          </CardHeader>
          <CardContent>
            {careerOptions.length > 0 ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {careerOptions.slice(0, 4).map((opt) => (
                  <Link
                    key={opt.id}
                    to={`/careers/${opt.id}`}
                    className="rounded-xl border border-slate-200 p-4 transition hover:border-brand-purple/40 hover:shadow-soft"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <Badge variant="purple">{opt.pathway_type.split(' ')[0]}</Badge>
                      {opt.match_score && (
                        <span className="text-xs font-bold text-teal-700">{opt.match_score}% fit</span>
                      )}
                    </div>
                    <p className="font-display text-sm font-bold text-navy-900">{opt.title}</p>
                    <p className="mt-1 text-xs text-slate-600 line-clamp-2">{opt.summary}</p>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-6 text-center">
                <p className="text-sm font-medium text-slate-700">
                  No AI career recommendations generated yet.
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  We never show hardcoded fake AI matches. Complete at least one assessment and click “Generate AI Report” with your Supabase + Gemini backend connected.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Quick Shortcuts</CardTitle>
            <CardDescription>Jump to family and vocational tools.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {[
              { label: 'Compare Degree, Diploma & ITI', to: '/comparison', icon: <GitCompare className="h-4 w-4 text-brand-purple" /> },
              { label: 'Share with Parents (Consent)', to: '/parent-dashboard', icon: <Users className="h-4 w-4 text-blue-600" /> },
              { label: 'Download PDF Career Report', to: '/report', icon: <FileDown className="h-4 w-4 text-teal-600" /> },
              { label: 'Chat with AI Career Mentor', to: '/chat', icon: <Bot className="h-4 w-4 text-indigo-600" /> },
            ].map((q) => (
              <Link
                key={q.to}
                to={q.to}
                className="flex items-center justify-between rounded-xl border border-slate-200/80 px-3.5 py-2.5 text-sm font-medium text-navy-900 hover:bg-slate-50"
              >
                <span className="flex items-center gap-2.5">
                  {q.icon}
                  {q.label}
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
