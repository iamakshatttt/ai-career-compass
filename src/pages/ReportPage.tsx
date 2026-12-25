import { FileDown, Printer, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert } from '@/components/ui/alert';
import { useAuth } from '@/contexts/AuthContext';
import { useCareerData } from '@/contexts/CareerDataContext';
import { downloadCareerReportPDF } from '@/lib/pdfReport';
import { formatDate } from '@/lib/utils';

export function ReportPage() {
  const { profile } = useAuth();
  const { aptitudeAssessment, interestAssessment, latestReport, careerOptions, skillGaps, roadmap, milestones } =
    useCareerData();

  const handleDownloadPdf = () => {
    downloadCareerReportPDF({
      profile,
      aptitudeAssessment,
      interestAssessment,
      report: latestReport,
      careerOptions,
      skillGaps,
      roadmap,
      milestones,
    });
  };

  return (
    <AppLayout>
      <PageHeader
        badge={<Badge variant="navy">Exportable PDF Summary</Badge>}
        title="Downloadable Career Report"
        description="Download a clean, structured PDF career counselling report to review with parents, teachers, or mentors — generated directly from your profile, assessments, and live AI analysis."
        actions={
          <div className="flex flex-wrap gap-2 no-print">
            <Button variant="outline" onClick={() => window.print()}>
              <Printer className="h-4 w-4" />
              Print Page
            </Button>
            <Button variant="brand" onClick={handleDownloadPdf}>
              <FileDown className="h-4 w-4" />
              Download PDF Report
            </Button>
          </div>
        }
      />

      {!latestReport && (
        <Alert variant="warning" className="mb-5 no-print" title="AI report section not generated yet">
          You can still download a PDF containing your profile and completed assessment scores. For full Gemini AI recommendations, skill gaps, and roadmap inside your PDF,{' '}
          <Link to="/recommendations" className="underline font-semibold">generate your AI report first</Link>.
        </Alert>
      )}

      {/* Branded Printable Report Preview */}
      <Card className="overflow-hidden border-slate-200 shadow-elevated">
        {/* Report Header */}
        <div className="bg-navy-mesh px-8 py-8 text-white">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-200">
                AI Career Compass • Guidance Report
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold">
                Personalised Career Guidance Report
              </h2>
              <p className="mt-1 text-xs text-slate-300">
                Prepared for: <strong className="text-white">{profile?.full_name || 'Student'}</strong> • Date:{' '}
                {formatDate(latestReport?.created_at ?? new Date().toISOString())}
                {latestReport?.model_used ? ` • Model: ${latestReport.model_used}` : ''}
              </p>
            </div>
            <Badge variant="purple" className="bg-white/15 text-white border-white/25 w-fit">
              Family Decision Copy
            </Badge>
          </div>
        </div>

        <CardContent className="p-6 sm:p-8 space-y-8 text-sm text-slate-700">
          {/* Section 1: Student Profile */}
          <section>
            <h3 className="font-display text-base font-bold text-navy-900 border-b border-slate-200 pb-2 mb-3">
              1. Student Profile Snapshot
            </h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 text-xs">
              <div className="rounded-lg bg-slate-50 p-3"><strong>Education:</strong> {profile?.education_level || 'Not set'}</div>
              <div className="rounded-lg bg-slate-50 p-3"><strong>Stream:</strong> {profile?.stream || 'Not set'}</div>
              <div className="rounded-lg bg-slate-50 p-3"><strong>Location:</strong> {profile?.state_region || 'India'} ({profile?.city_type || '—'})</div>
              <div className="rounded-lg bg-slate-50 p-3"><strong>Budget Preference:</strong> {profile?.financial_tier || 'Not set'}</div>
              <div className="rounded-lg bg-slate-50 p-3"><strong>Skills:</strong> {(profile?.existing_skills || []).join(', ') || 'None listed'}</div>
              <div className="rounded-lg bg-slate-50 p-3"><strong>Interests:</strong> {(profile?.interests || []).join(', ') || 'Exploring'}</div>
            </div>
          </section>

          {/* Section 2: Assessment Summary */}
          <section>
            <h3 className="font-display text-base font-bold text-navy-900 border-b border-slate-200 pb-2 mb-3">
              2. Assessment Summary (Exploratory Self-Check)
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { label: 'Aptitude Self-Check', rec: aptitudeAssessment },
                { label: 'Interest & Preference Check', rec: interestAssessment },
              ].map((block) => (
                <div key={block.label} className="rounded-xl border border-slate-200 p-4 space-y-2">
                  <p className="font-bold text-navy-900 text-xs uppercase tracking-wider">{block.label}</p>
                  {block.rec?.domain_scores && Object.keys(block.rec.domain_scores).length > 0 ? (
                    <div className="space-y-1.5 text-xs">
                      {Object.entries(block.rec.domain_scores).map(([k, v]) => (
                        <div key={k} className="flex justify-between">
                          <span>{k}</span>
                          <span className="font-bold text-brand-purple">{v}/100</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500">Not completed yet.</p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Section 3: AI Recommendations */}
          <section>
            <h3 className="font-display text-base font-bold text-navy-900 border-b border-slate-200 pb-2 mb-3">
              3. Recommended Career Options
            </h3>
            {latestReport && careerOptions.length > 0 ? (
              <div className="space-y-4">
                <p className="text-sm text-slate-700 leading-relaxed bg-indigo-50/50 rounded-xl p-4 border border-indigo-100">
                  {latestReport.executive_summary}
                </p>
                {careerOptions.map((opt, idx) => (
                  <div key={opt.id} className="rounded-xl border border-slate-200 p-4 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-bold text-navy-900">{idx + 1}. {opt.title}</p>
                      <Badge variant="purple">{opt.pathway_type}</Badge>
                    </div>
                    <p className="text-xs text-slate-600">{opt.summary}</p>
                    <p className="text-xs"><strong>Why it matches:</strong> {opt.why_it_matches}</p>
                    <p className="text-xs"><strong>Skills:</strong> {opt.required_skills.join(', ')}</p>
                    <p className="text-xs"><strong>Vocational alternatives:</strong> {opt.vocational_options.join(' • ') || '—'}</p>
                    <p className="text-[11px] text-slate-500"><strong>Cost note:</strong> {opt.estimated_cost_note}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-xs text-slate-500">
                <Sparkles className="mx-auto h-5 w-5 text-slate-400 mb-2" />
                No Gemini AI recommendations saved yet. Complete your assessments and generate your AI report to include personalized recommendations here.
              </div>
            )}
          </section>

          {/* Section 4: Skill Gaps & Roadmap */}
          {skillGaps.length > 0 && (
            <section>
              <h3 className="font-display text-base font-bold text-navy-900 border-b border-slate-200 pb-2 mb-3">
                4. Skill Gap Highlights
              </h3>
              <div className="flex flex-wrap gap-2">
                {skillGaps.map((s) => (
                  <Badge key={s.id} variant={s.gap_status === 'existing' ? 'teal' : s.gap_status === 'missing' ? 'red' : 'purple'}>
                    {s.skill_name} • {s.gap_status} ({s.priority})
                  </Badge>
                ))}
              </div>
            </section>
          )}

          {roadmap && milestones.length > 0 && (
            <section>
              <h3 className="font-display text-base font-bold text-navy-900 border-b border-slate-200 pb-2 mb-3">
                5. Learning Roadmap: {roadmap.title}
              </h3>
              <div className="space-y-2 text-xs">
                {milestones.map((m) => (
                  <div key={m.id} className="rounded-lg bg-slate-50 border border-slate-200/70 p-3">
                    <span className="font-bold text-navy-900 uppercase">[{m.stage}]</span>{' '}
                    <span className="font-semibold text-navy-900">{m.title}</span> ({m.estimated_duration}) — {m.description}
                  </div>
                ))}
              </div>
            </section>
          )}

          <p className="text-[11px] text-slate-500 pt-4 border-t border-slate-200">
            Disclaimer: Recommendations in this report are generated as career exploration guidance for student and family discussion. They do not represent final career decisions, scientifically validated psychological diagnoses, or guaranteed salaries/placements.
          </p>
        </CardContent>
      </Card>
    </AppLayout>
  );
}
