import { useState } from 'react';
import { CheckCircle2, ExternalLink, GitCompare, MessageSquareHeart, Sparkles } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AppLayout } from '@/components/layout/AppLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert } from '@/components/ui/alert';
import { OFFICIAL_PATHWAYS, PATHWAY_COMPARISON_METRICS } from '@/data/vocationalPathways';
import { useCareerData } from '@/contexts/CareerDataContext';
import { cn } from '@/lib/utils';

const PATHWAY_CHART_META: Record<string, { dataKey: string; label: string; color: string }> = {
  'pathway-btech': { dataKey: 'BTech', label: 'Degree', color: '#f5c518' },
  'pathway-diploma': { dataKey: 'Diploma', label: 'Diploma', color: '#38bdf8' },
  'pathway-iti': { dataKey: 'ITI', label: 'ITI (CTS)', color: '#2dd4bf' },
  'pathway-naps': { dataKey: 'NAPS', label: 'Apprenticeship (NAPS)', color: '#fb923c' },
  'pathway-sidh': { dataKey: 'SIDH', label: 'Skill Cert (SIDH)', color: '#a78bfa' },
};

export function ComparisonPage() {
  const { careerOptions } = useCareerData();
  const [selectedIds, setSelectedIds] = useState<string[]>([
    'pathway-btech',
    'pathway-diploma',
    'pathway-iti',
  ]);
  const [familyChecklist, setFamilyChecklist] = useState<Record<string, boolean>>({});

  const toggleId = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        if (prev.length <= 2) return prev; // Keep at least 2 selected for comparison
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const selectedPathways = OFFICIAL_PATHWAYS.filter((p) => selectedIds.includes(p.id));

  const DISCUSSION_ITEMS = [
    'Are we comparing government colleges/ITIs/polytechnics alongside private fees?',
    'Does the student learn better through hands-on workshops or classroom theory?',
    'Have we checked upward mobility (e.g., ITI → Diploma → Degree lateral entry)?',
    'Can we combine the main qualification with short free NCVET/SWAYAM/SIDH skills?',
    'Are we deciding based on the student’s strengths rather than peer pressure?',
  ];

  return (
    <AppLayout>
      <PageHeader
        badge={<Badge variant="teal">Student-Parent Decision Tool</Badge>}
        title="Student-Parent Career & Pathway Comparison"
        description="Compare Traditional Degrees, Polytechnic Diplomas, ITI (CTS), NAPS Apprenticeships, and NSQF Skill Certifications side-by-side — showing how multiple paths lead to strong careers."
      />

      <Alert variant="info" className="mb-6">
        <strong>Why compare pathways equally?</strong> Under India’s NCVET, NSQF, and National Credit Framework (NCrF), vocational and technical pathways offer recognized skills and upward mobility — helping families avoid unnecessary debt or rigid assumptions.
      </Alert>

      {/* Pathway Selector Chips */}
      <Card className="p-5 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <p className="text-sm font-bold text-navy-900">Select 2 to 3 official pathways to compare:</p>
          <span className="text-xs text-slate-500">{selectedIds.length}/3 selected</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {OFFICIAL_PATHWAYS.map((p) => {
            const active = selectedIds.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => toggleId(p.id)}
                className={cn(
                  'rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all',
                  active
                    ? 'border-brand-purple bg-indigo-50 text-brand-purple ring-2 ring-brand-purple/20'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                )}
              >
                {p.pathwayType}
              </button>
            );
          })}
        </div>
      </Card>

      {/* Side-by-Side Comparison Matrix */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 mb-6">
        {selectedPathways.map((p) => (
          <Card key={p.id} className="flex flex-col p-6">
            <div className="flex items-start justify-between gap-2 mb-2">
              <Badge variant="navy">{p.pathwayType}</Badge>
              <a
                href={p.officialPortalUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-slate-500 hover:text-navy-900 inline-flex items-center gap-1"
              >
                Official <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <h3 className="font-display text-lg font-bold text-navy-900">{p.title}</h3>
            <p className="mt-0.5 text-xs font-semibold text-brand-purple">{p.governingBody}</p>

            <div className="mt-4 space-y-3 text-xs flex-1">
              <div className="rounded-lg bg-slate-50 p-3">
                <p className="font-bold text-navy-900">Typical Duration</p>
                <p className="text-slate-600 mt-0.5">{p.typicalDuration}</p>
              </div>
              <div className="rounded-lg bg-slate-50 p-3">
                <p className="font-bold text-navy-900">Entry Requirement</p>
                <p className="text-slate-600 mt-0.5">{p.entryRequirement}</p>
              </div>
              <div className="rounded-lg bg-slate-50 p-3">
                <p className="font-bold text-navy-900">Hands-On Focus</p>
                <div className="mt-1.5 flex items-center gap-2">
                  <div className="h-2 flex-1 rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand-purple to-teal-500"
                      style={{ width: `${p.handsOnRatio}%` }}
                    />
                  </div>
                  <span className="font-bold text-navy-900">{p.handsOnRatio}%</span>
                </div>
              </div>
              <div className="rounded-lg bg-slate-50 p-3">
                <p className="font-bold text-navy-900">Cost Guidance</p>
                <p className="text-slate-600 mt-0.5 leading-relaxed">{p.costGuidance}</p>
              </div>
              <div className="rounded-lg bg-teal-50/70 border border-teal-100 p-3">
                <p className="font-bold text-teal-900">Further Mobility</p>
                <p className="text-teal-800 mt-0.5 leading-relaxed">{p.mobilityPath}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Visual Chart Comparison */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GitCompare className="h-5 w-5 text-brand-purple" />
              Illustrative Pathway Balance
            </CardTitle>
            <CardDescription>
              Visual comparison of learning style and entry timeline across Indian pathways (*affordability assumes government institution baseline — verify actual fees).
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={PATHWAY_COMPARISON_METRICS} margin={{ top: 10, right: 10, left: -18, bottom: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="metric" tick={{ fontSize: 11, fill: '#475569' }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748b' }} />
                  <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                  {selectedIds.map((id) => {
                    const meta = PATHWAY_CHART_META[id];
                    if (!meta) return null;
                    return (
                      <Bar
                        key={id}
                        dataKey={meta.dataKey}
                        name={meta.label}
                        fill={meta.color}
                        radius={[4, 4, 0, 0]}
                      />
                    );
                  })}
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Family Discussion Checklist */}
        <Card className="lg:col-span-5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquareHeart className="h-5 w-5 text-brand-purple" />
              Family Discussion Checklist
            </CardTitle>
            <CardDescription>Talk through these points together before finalizing any admission.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {DISCUSSION_ITEMS.map((item) => {
              const checked = Boolean(familyChecklist[item]);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFamilyChecklist((prev) => ({ ...prev, [item]: !prev[item] }))}
                  className={cn(
                    'flex w-full items-start gap-3 rounded-xl border p-3 text-left text-xs transition',
                    checked
                      ? 'border-teal-200 bg-teal-50/70 text-teal-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  )}
                >
                  <CheckCircle2 className={cn('h-4 w-4 shrink-0 mt-0.5', checked ? 'text-teal-600' : 'text-slate-300')} />
                  <span className="leading-relaxed">{item}</span>
                </button>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {/* Also Compare AI-Recommended Careers if present */}
      {careerOptions.length >= 2 && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-brand-purple" />
              Compare Your AI-Recommended Careers
            </CardTitle>
            <CardDescription>Side-by-side summary from your latest live Gemini AI career report.</CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2.5 pr-4 font-semibold">Career</th>
                  <th className="py-2.5 pr-4 font-semibold">Pathway Type</th>
                  <th className="py-2.5 pr-4 font-semibold">Duration</th>
                  <th className="py-2.5 pr-4 font-semibold">Key Skills</th>
                  <th className="py-2.5 font-semibold">Match Signal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {careerOptions.map((c) => (
                  <tr key={c.id}>
                    <td className="py-3 pr-4 font-bold text-navy-900">{c.title}</td>
                    <td className="py-3 pr-4 text-slate-600">{c.pathway_type}</td>
                    <td className="py-3 pr-4 text-slate-600">{c.estimated_duration}</td>
                    <td className="py-3 pr-4 text-slate-600">{c.required_skills.slice(0, 3).join(', ')}</td>
                    <td className="py-3 font-bold text-brand-purple">{c.match_score ? `${c.match_score}%` : c.fit_label}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}
    </AppLayout>
  );
}
