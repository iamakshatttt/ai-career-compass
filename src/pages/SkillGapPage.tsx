import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, CheckCircle2, Sparkles } from 'lucide-react';
import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { AppLayout } from '@/components/layout/AppLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/common/EmptyState';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/input';
import { useCareerData } from '@/contexts/CareerDataContext';
import type { SkillGapItem } from '@/types';
import { cn } from '@/lib/utils';

const STATUS_COLORS: Record<string, string> = {
  existing: '#34d399',
  missing: '#fb7185',
  recommended: '#818cf8',
};

export function SkillGapPage() {
  const { skillGaps, updateSkillProgress, latestReport } = useCareerData();
  const [statusFilter, setStatusFilter] = useState<'all' | 'existing' | 'missing' | 'recommended'>('all');
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all');

  const existingCount = skillGaps.filter((s) => s.gap_status === 'existing').length;
  const missingCount = skillGaps.filter((s) => s.gap_status === 'missing').length;
  const recommendedCount = skillGaps.filter((s) => s.gap_status === 'recommended').length;
  const acquiredCount = skillGaps.filter((s) => s.user_progress === 'acquired' || s.gap_status === 'existing').length;

  const pieData = [
    { name: 'Existing Skills', value: existingCount, key: 'existing' },
    { name: 'Missing Skills', value: missingCount, key: 'missing' },
    { name: 'Recommended', value: recommendedCount, key: 'recommended' },
  ].filter((d) => d.value > 0);

  const filtered = skillGaps.filter((s) => {
    if (statusFilter !== 'all' && s.gap_status !== statusFilter) return false;
    if (priorityFilter !== 'all' && s.priority !== priorityFilter) return false;
    return true;
  });

  return (
    <AppLayout>
      <PageHeader
        badge={<Badge variant="purple">AI Skill Mapping</Badge>}
        title="Skill Gap Analysis"
        description="Compare your current strengths against the foundational, technical, and soft skills needed for your recommended career paths."
        actions={
          <Link to="/roadmap">
            <Button variant="outline">View Learning Roadmap →</Button>
          </Link>
        }
      />

      {!latestReport || skillGaps.length === 0 ? (
        <EmptyState
          icon={<BarChart3 className="h-6 w-6" />}
          title="No skill gap analysis yet"
          description="Skill gap mapping is generated directly by Google Gemini AI based on your profile and assessments. Complete your checks and generate a career report first."
          action={
            <Link to="/recommendations">
              <Button variant="brand">
                <Sparkles className="h-4 w-4" />
                Go to Career Recommendations
              </Button>
            </Link>
          }
        />
      ) : (
        <div className="space-y-6">
          {/* Summary Stats */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="p-5">
              <p className="text-xs font-medium text-slate-500">Existing Skills</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-teal-700">{existingCount}</p>
            </Card>
            <Card className="p-5">
              <p className="text-xs font-medium text-slate-500">Missing Core Skills</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-red-600">{missingCount}</p>
            </Card>
            <Card className="p-5">
              <p className="text-xs font-medium text-slate-500">Recommended Next</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-brand-purple">{recommendedCount}</p>
            </Card>
            <Card className="p-5">
              <p className="text-xs font-medium text-slate-500">Marked Acquired / Ready</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-navy-900">
                {acquiredCount}/{skillGaps.length}
              </p>
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Breakdown Chart */}
            <Card className="lg:col-span-4">
              <CardHeader>
                <CardTitle>Skill Distribution</CardTitle>
                <CardDescription>Overview of your current vs target skill mix.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-56 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={52} outerRadius={80} paddingAngle={3}>
                        {pieData.map((entry) => (
                          <Cell key={entry.key} fill={STATUS_COLORS[entry.key]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-2 space-y-1.5 text-xs">
                  {pieData.map((d) => (
                    <div key={d.key} className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-slate-700">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: STATUS_COLORS[d.key] }} />
                        {d.name}
                      </span>
                      <span className="font-bold text-navy-900">{d.value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Skill Cards List */}
            <div className="lg:col-span-8 space-y-4">
              <Card className="p-4 flex flex-wrap items-center gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {(['all', 'existing', 'missing', 'recommended'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(st)}
                      className={cn(
                        'rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition',
                        statusFilter === st
                          ? 'bg-navy-900 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      )}
                    >
                      {st}
                    </button>
                  ))}
                </div>
                <div className="ml-auto flex items-center gap-2">
                  <span className="text-xs text-slate-500">Priority:</span>
                  <Select
                    className="h-8 w-32 text-xs"
                    value={priorityFilter}
                    onChange={(e) => setPriorityFilter(e.target.value as 'all' | 'high' | 'medium' | 'low')}
                  >
                    <option value="all">All Levels</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </Select>
                </div>
              </Card>

              <div className="space-y-3">
                {filtered.map((skill) => (
                  <Card key={skill.id} className="p-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-base font-bold text-navy-900">
                            {skill.skill_name}
                          </h3>
                          <Badge
                            variant={
                              skill.gap_status === 'existing'
                                ? 'teal'
                                : skill.gap_status === 'missing'
                                ? 'red'
                                : 'purple'
                            }
                            className="capitalize"
                          >
                            {skill.gap_status}
                          </Badge>
                          <Badge
                            variant={
                              skill.priority === 'high'
                                ? 'amber'
                                : skill.priority === 'medium'
                                ? 'blue'
                                : 'outline'
                            }
                            className="capitalize"
                          >
                            {skill.priority} priority
                          </Badge>
                          <span className="text-[11px] text-slate-500">{skill.category}</span>
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed">{skill.reason}</p>
                        <p className="text-xs text-navy-800 bg-slate-50 rounded-lg px-3 py-2 border border-slate-100">
                          <strong>Practical next step:</strong> {skill.suggested_action}
                        </p>
                      </div>

                      <div className="shrink-0 sm:w-40 space-y-1">
                        <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                          My Progress
                        </label>
                        <Select
                          className="h-9 text-xs"
                          value={skill.user_progress}
                          onChange={(e) =>
                            updateSkillProgress(skill.id, e.target.value as SkillGapItem['user_progress'])
                          }
                        >
                          <option value="not_started">Not Started</option>
                          <option value="in_progress">In Progress</option>
                          <option value="acquired">Acquired</option>
                        </Select>
                        {skill.user_progress === 'acquired' && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-700">
                            <CheckCircle2 className="h-3.5 w-3.5" /> Saved
                          </span>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
