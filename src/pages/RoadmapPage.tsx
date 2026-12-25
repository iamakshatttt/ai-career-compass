import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle2, Circle, FolderKanban, Map, Sparkles } from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/common/EmptyState';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useCareerData } from '@/contexts/CareerDataContext';
import { cn } from '@/lib/utils';

const STAGES: Array<{ key: 'beginner' | 'intermediate' | 'advanced'; label: string; desc: string }> = [
  { key: 'beginner', label: 'Beginner Stage', desc: 'Core concepts, habits & first mini-projects' },
  { key: 'intermediate', label: 'Intermediate Stage', desc: 'Applied tools, structured practice & portfolio' },
  { key: 'advanced', label: 'Advanced Stage', desc: 'Real-world projects, internships & certifications' },
];

export function RoadmapPage() {
  const { roadmap, milestones, toggleMilestoneComplete } = useCareerData();
  const [activeStage, setActiveStage] = useState<'all' | 'beginner' | 'intermediate' | 'advanced'>('all');

  const completed = milestones.filter((m) => m.is_completed).length;
  const pct = milestones.length > 0 ? Math.round((completed / milestones.length) * 100) : 0;

  const visibleMilestones = milestones.filter((m) => activeStage === 'all' || m.stage === activeStage);

  return (
    <AppLayout>
      <PageHeader
        badge={<Badge variant="teal">Step-by-Step Plan</Badge>}
        title="Personalised Learning Roadmap"
        description="Follow beginner, intermediate, and advanced milestones with hands-on projects and trusted resources tailored to your target career."
        actions={
          <Link to="/report">
            <Button variant="outline">Export PDF Report</Button>
          </Link>
        }
      />

      {!roadmap || milestones.length === 0 ? (
        <EmptyState
          icon={<Map className="h-6 w-6" />}
          title="No learning roadmap generated yet"
          description="Generate your personalised Gemini AI career report to unlock a structured Beginner → Intermediate → Advanced learning plan with projects."
          action={
            <Link to="/recommendations">
              <Button variant="brand">
                <Sparkles className="h-4 w-4" />
                Generate AI Report
              </Button>
            </Link>
          }
        />
      ) : (
        <div className="space-y-6">
          {/* Overview Banner */}
          <Card className="bg-navy-900 text-white border-0 p-6">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-1.5 max-w-2xl">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="purple" className="bg-indigo-500/30 text-indigo-100 border-indigo-300/30">
                    Target: {roadmap.target_career}
                  </Badge>
                  <Badge variant="teal" className="bg-teal-500/20 text-teal-200 border-teal-400/30">
                    Timeline: {roadmap.estimated_total_timeline}
                  </Badge>
                </div>
                <h2 className="font-display text-2xl font-bold pt-1">{roadmap.title}</h2>
                <p className="text-sm text-slate-300 leading-relaxed">{roadmap.overview}</p>
              </div>
              <div className="lg:w-64 rounded-2xl border border-white/15 bg-white/10 p-4 space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-200">Overall Completion</span>
                  <span className="text-teal-300">{pct}%</span>
                </div>
                <Progress value={pct} className="bg-white/20" />
                <p className="text-[11px] text-slate-300">
                  {completed} of {milestones.length} milestones completed
                </p>
              </div>
            </div>
          </Card>

          {/* Stage Selector */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveStage('all')}
              className={cn(
                'rounded-xl px-4 py-2 text-xs font-semibold transition border',
                activeStage === 'all'
                  ? 'bg-navy-900 text-white border-navy-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              )}
            >
              All Stages ({milestones.length})
            </button>
            {STAGES.map((stage) => {
              const stageItems = milestones.filter((m) => m.stage === stage.key);
              const stageDone = stageItems.filter((m) => m.is_completed).length;
              return (
                <button
                  key={stage.key}
                  type="button"
                  onClick={() => setActiveStage(stage.key)}
                  className={cn(
                    'rounded-xl px-4 py-2 text-xs font-semibold transition border',
                    activeStage === stage.key
                      ? 'bg-brand-purple text-white border-brand-purple'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  )}
                >
                  {stage.label} ({stageDone}/{stageItems.length})
                </button>
              );
            })}
          </div>

          {/* Milestones Timeline */}
          <div className="space-y-4">
            {visibleMilestones.map((m, idx) => (
              <Card
                key={m.id}
                className={cn(
                  'transition-all',
                  m.is_completed && 'border-teal-200 bg-teal-50/30'
                )}
              >
                <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between pb-3">
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => toggleMilestoneComplete(m.id, !m.is_completed)}
                      className="mt-0.5 shrink-0 transition-transform hover:scale-105"
                      aria-label={m.is_completed ? 'Mark milestone incomplete' : 'Mark milestone complete'}
                    >
                      {m.is_completed ? (
                        <CheckCircle2 className="h-6 w-6 text-teal-600" />
                      ) : (
                        <Circle className="h-6 w-6 text-slate-300 hover:text-brand-purple" />
                      )}
                    </button>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <Badge
                          variant={
                            m.stage === 'beginner'
                              ? 'blue'
                              : m.stage === 'intermediate'
                              ? 'purple'
                              : 'teal'
                          }
                          className="capitalize"
                        >
                          {m.stage}
                        </Badge>
                        <span className="text-xs font-medium text-slate-500">
                          Step {idx + 1} • {m.estimated_duration}
                        </span>
                      </div>
                      <CardTitle className={cn('text-lg', m.is_completed && 'line-through text-slate-500')}>
                        {m.title}
                      </CardTitle>
                      <CardDescription className="mt-1">{m.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="grid gap-4 sm:grid-cols-2 sm:pl-14">
                  {m.suggested_projects.length > 0 && (
                    <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3.5">
                      <p className="flex items-center gap-1.5 text-xs font-bold text-navy-900 mb-1.5">
                        <FolderKanban className="h-3.5 w-3.5 text-brand-purple" /> Suggested Projects
                      </p>
                      <ul className="space-y-1 text-xs text-slate-700 list-disc pl-4">
                        {m.suggested_projects.map((p, i) => <li key={i}>{p}</li>)}
                      </ul>
                    </div>
                  )}
                  {m.learning_resources.length > 0 && (
                    <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3.5">
                      <p className="flex items-center gap-1.5 text-xs font-bold text-navy-900 mb-1.5">
                        <BookOpen className="h-3.5 w-3.5 text-teal-600" /> Learning Resources
                      </p>
                      <ul className="space-y-1 text-xs text-slate-700 list-disc pl-4">
                        {m.learning_resources.map((r, i) => <li key={i}>{r}</li>)}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </AppLayout>
  );
}
