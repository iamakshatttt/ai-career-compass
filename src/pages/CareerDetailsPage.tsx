import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  GitCompare,
  GraduationCap,
  Map,
  Users,
  AlertCircle,
} from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/common/EmptyState';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useCareerData } from '@/contexts/CareerDataContext';
import { OFFICIAL_PATHWAYS } from '@/data/vocationalPathways';

export function CareerDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { careerOptions } = useCareerData();

  const aiCareer = careerOptions.find((c) => c.id === id);
  const officialPathway = OFFICIAL_PATHWAYS.find((p) => p.id === id);

  if (officialPathway) {
    return (
      <AppLayout>
        <div className="mb-4">
          <Link to="/recommendations" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-navy-900">
            <ArrowLeft className="h-4 w-4" /> Back to Recommendations & Pathways
          </Link>
        </div>

        <PageHeader
          badge={<Badge variant="teal">Official Reference Pathway • {officialPathway.pathwayType}</Badge>}
          title={officialPathway.title}
          description={`Regulated / Overseen by ${officialPathway.governingBody}. Typical duration: ${officialPathway.typicalDuration}.`}
          actions={
            <a href={officialPathway.officialPortalUrl} target="_blank" rel="noreferrer">
              <Button variant="brand">
                Visit Official Portal
                <ExternalLink className="h-4 w-4" />
              </Button>
            </a>
          }
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <Card>
              <CardHeader><CardTitle>Overview & Best Fit</CardTitle></CardHeader>
              <CardContent className="space-y-3 text-sm text-slate-700 leading-relaxed">
                <p>{officialPathway.bestFor}</p>
                <p><strong>Entry Requirement:</strong> {officialPathway.entryRequirement}</p>
                <p><strong>Long-Term Mobility (NSQF / NCrF):</strong> {officialPathway.mobilityPath}</p>
                <p><strong>Cost & Scholarship Note:</strong> {officialPathway.costGuidance}</p>
              </CardContent>
            </Card>

            <div className="grid gap-5 sm:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <CheckCircle2 className="h-4 w-4 text-teal-600" /> Key Strengths
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                    {officialPathway.strengths.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <AlertCircle className="h-4 w-4 text-amber-600" /> Important Considerations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                    {officialPathway.considerations.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-4">
            <Card>
              <CardHeader><CardTitle className="text-base">Skills Developed</CardTitle></CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {officialPathway.keySkills.map((sk) => <Badge key={sk} variant="navy">{sk}</Badge>)}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Users className="h-4 w-4 text-brand-purple" /> Family Discussion Prompts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5">
                  {officialPathway.familyDiscussionQuestions.map((q) => <li key={q}>{q}</li>)}
                </ul>
              </CardContent>
            </Card>

            <Link to="/comparison" className="block">
              <Button variant="outline" className="w-full">
                <GitCompare className="h-4 w-4" /> Compare with Other Pathways
              </Button>
            </Link>
          </div>
        </div>
      </AppLayout>
    );
  }

  if (!aiCareer) {
    return (
      <AppLayout>
        <EmptyState
          icon={<GraduationCap className="h-6 w-6" />}
          title="Career option not found"
          description="This career detail page may belong to a session you haven’t generated yet. Return to Recommendations to view your AI matches or official vocational pathways."
          action={
            <Link to="/recommendations">
              <Button variant="brand">Back to Recommendations</Button>
            </Link>
          }
        />
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="mb-4">
        <Link to="/recommendations" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-navy-900">
          <ArrowLeft className="h-4 w-4" /> Back to Recommendations
        </Link>
      </div>

      <PageHeader
        badge={
          <div className="flex flex-wrap gap-2">
            <Badge variant="purple">{aiCareer.pathway_type}</Badge>
            <Badge variant="teal">{aiCareer.fit_label}</Badge>
            {aiCareer.match_score !== null && <Badge variant="navy">{aiCareer.match_score}% Match Signal</Badge>}
          </div>
        }
        title={aiCareer.title}
        description={aiCareer.summary}
        actions={
          <div className="flex gap-2">
            <Link to="/roadmap">
              <Button variant="brand">
                <Map className="h-4 w-4" /> View Learning Roadmap
              </Button>
            </Link>
            <Link to="/comparison">
              <Button variant="outline">
                <GitCompare className="h-4 w-4" /> Compare Routes
              </Button>
            </Link>
          </div>
        }
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <Card>
            <CardHeader><CardTitle>Why This Career Matches You</CardTitle></CardHeader>
            <CardContent className="text-sm text-slate-700 leading-relaxed space-y-3">
              <p>{aiCareer.why_it_matches}</p>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-600">
                <strong>Estimated Duration:</strong> {aiCareer.estimated_duration}<br />
                <strong>Cost Awareness Note:</strong> {aiCareer.estimated_cost_note}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-5 sm:grid-cols-2">
            <Card>
              <CardHeader><CardTitle className="text-base text-teal-800">Advantages</CardTitle></CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                  {aiCareer.advantages.map((a, i) => <li key={i}>{a}</li>)}
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle className="text-base text-amber-800">Limitations / Trade-offs</CardTitle></CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                  {aiCareer.limitations.map((l, i) => <li key={i}>{l}</li>)}
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader><CardTitle>Education & Alternative Pathways</CardTitle></CardHeader>
            <CardContent className="space-y-4 text-sm text-slate-700">
              <div>
                <p className="font-semibold text-navy-900 mb-1.5">Qualifications</p>
                <ul className="list-disc pl-5 space-y-1">
                  {aiCareer.educational_qualifications.map((q, i) => <li key={i}>{q}</li>)}
                </ul>
              </div>
              {aiCareer.vocational_options.length > 0 && (
                <div>
                  <p className="font-semibold text-teal-800 mb-1.5">Vocational / Skill-Based Alternatives</p>
                  <ul className="list-disc pl-5 space-y-1">
                    {aiCareer.vocational_options.map((v, i) => <li key={i}>{v}</li>)}
                  </ul>
                </div>
              )}
              {aiCareer.alternative_paths.length > 0 && (
                <div>
                  <p className="font-semibold text-navy-900 mb-1.5">Related / Lateral Career Paths</p>
                  <ul className="list-disc pl-5 space-y-1">
                    {aiCareer.alternative_paths.map((a, i) => <li key={i}>{a}</li>)}
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6 lg:col-span-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Skills Required</CardTitle></CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {aiCareer.required_skills.map((s) => <Badge key={s} variant="navy">{s}</Badge>)}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Users className="h-4 w-4 text-brand-purple" /> Discuss with Your Family
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5">
                {aiCareer.discussion_points.map((d, i) => <li key={i}>{d}</li>)}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
