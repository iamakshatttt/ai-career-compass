import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  CheckCircle2,
  Copy,
  GitCompare,
  Loader2,
  Lock,
  ShieldCheck,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input, Label } from '@/components/ui/input';
import { Alert } from '@/components/ui/alert';
import { useAuth } from '@/contexts/AuthContext';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import type {
  AssessmentRecord,
  CareerOption,
  CareerReport,
  ParentStudentLink,
  RoadmapMilestone,
  SkillGapItem,
} from '@/types';

interface SharedStudentView {
  studentId: string;
  studentName: string;
  educationLevel: string;
  stream: string;
  financialTier: string;
  careerGoals: string;
  shareSummary: boolean;
  shareRoadmap: boolean;
  shareSkills: boolean;
  assessments: AssessmentRecord[];
  latestReport: CareerReport | null;
  careerOptions: CareerOption[];
  skillGaps: SkillGapItem[];
  milestones: RoadmapMilestone[];
}

export function ParentDashboardPage() {
  const { user, profile } = useAuth();
  const [links, setLinks] = useState<ParentStudentLink[]>([]);
  const [loadingLinks, setLoadingLinks] = useState(false);
  const [shareCodeInput, setShareCodeInput] = useState('');
  const [relationLabel, setRelationLabel] = useState('Parent / Guardian');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [selectedView, setSelectedView] = useState<SharedStudentView | null>(null);
  const [loadingView, setLoadingView] = useState(false);
  const [copied, setCopied] = useState(false);

  const loadLinks = useCallback(async () => {
    if (!user || !supabase || !isSupabaseConfigured) return;
    setLoadingLinks(true);
    const { data, error } = await supabase
      .from('parent_student_links')
      .select('*')
      .or(`parent_id.eq.${user.id},student_id.eq.${user.id}`)
      .order('created_at', { ascending: false });

    if (!error && data) {
      setLinks(data as ParentStudentLink[]);
    }
    setLoadingLinks(false);
  }, [user]);

  useEffect(() => {
    loadLinks();
  }, [loadLinks]);

  const handleRequestLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    if (!supabase || !user) return;
    if (shareCodeInput.trim().length < 6) {
      setFeedback({ type: 'error', text: 'Please enter the student’s 8-character share code.' });
      return;
    }
    setSubmitting(true);
    const { data, error } = await supabase.rpc('request_parent_link', {
      target_share_code: shareCodeInput.trim(),
      relation_label: relationLabel.trim() || 'Parent / Guardian',
    });
    setSubmitting(false);

    if (error) {
      setFeedback({ type: 'error', text: error.message });
      return;
    }
    const res = data as { ok?: boolean; message?: string; error?: string };
    if (!res?.ok) {
      setFeedback({ type: 'error', text: res?.error ?? 'Could not send link request.' });
      return;
    }
    setFeedback({ type: 'success', text: res.message ?? 'Request sent! Awaiting student approval.' });
    setShareCodeInput('');
    loadLinks();
  };

  const handleUpdateLinkStatus = async (linkId: string, status: 'approved' | 'revoked') => {
    if (!supabase) return;
    const { error } = await supabase
      .from('parent_student_links')
      .update({ status, approved_at: status === 'approved' ? new Date().toISOString() : null })
      .eq('id', linkId);
    if (error) {
      setFeedback({ type: 'error', text: error.message });
      return;
    }
    setFeedback({
      type: 'success',
      text: status === 'approved' ? 'Access approved! Your parent can now view your shared summary.' : 'Access revoked.',
    });
    if (status === 'revoked') setSelectedView(null);
    loadLinks();
  };

  const openSharedStudent = async (studentId: string) => {
    if (!supabase) return;
    setLoadingView(true);
    setFeedback(null);
    try {
      const [{ data: stuProfile }, { data: assessments }, { data: reports }] = await Promise.all([
        supabase
          .from('profiles')
          .select(
            'id, full_name, education_level, stream, financial_tier, career_goals, share_profile_summary, share_roadmap_with_parent, share_skill_gaps_with_parent'
          )
          .eq('id', studentId)
          .maybeSingle(),
        supabase.from('assessments').select('*').eq('user_id', studentId).eq('status', 'completed'),
        supabase
          .from('career_reports')
          .select('*')
          .eq('user_id', studentId)
          .order('created_at', { ascending: false })
          .limit(1),
      ]);

      if (!stuProfile) {
        setFeedback({ type: 'error', text: 'Consent is not active or student profile could not be loaded.' });
        return;
      }

      const latestReport = (reports?.[0] as CareerReport | undefined) ?? null;
      let careerOptions: CareerOption[] = [];
      let skillGaps: SkillGapItem[] = [];
      let milestones: RoadmapMilestone[] = [];

      if (latestReport) {
        const [{ data: opts }, { data: skills }, { data: rms }] = await Promise.all([
          supabase.from('career_options').select('*').eq('report_id', latestReport.id).order('display_order'),
          supabase.from('skill_gap_analysis').select('*').eq('report_id', latestReport.id),
          supabase.from('learning_roadmaps').select('id').eq('report_id', latestReport.id).limit(1),
        ]);
        careerOptions = (opts as CareerOption[]) ?? [];
        skillGaps = (skills as SkillGapItem[]) ?? [];
        if (rms?.[0]?.id) {
          const { data: ms } = await supabase
            .from('roadmap_milestones')
            .select('*')
            .eq('roadmap_id', rms[0].id)
            .order('milestone_order');
          milestones = (ms as RoadmapMilestone[]) ?? [];
        }
      }

      setSelectedView({
        studentId: stuProfile.id,
        studentName: stuProfile.full_name || 'Student',
        educationLevel: stuProfile.education_level,
        stream: stuProfile.stream,
        financialTier: stuProfile.financial_tier,
        careerGoals: stuProfile.career_goals,
        shareSummary: Boolean(stuProfile.share_profile_summary),
        shareRoadmap: Boolean(stuProfile.share_roadmap_with_parent),
        shareSkills: Boolean(stuProfile.share_skill_gaps_with_parent),
        assessments: (assessments as AssessmentRecord[]) ?? [],
        latestReport,
        careerOptions,
        skillGaps,
        milestones,
      });
    } finally {
      setLoadingView(false);
    }
  };

  const incomingForStudent = links.filter((l) => l.student_id === user?.id);
  const outgoingForParent = links.filter((l) => l.parent_id === user?.id);

  const copyCode = async () => {
    if (!profile?.parent_share_code) return;
    await navigator.clipboard.writeText(profile.parent_share_code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AppLayout>
      <PageHeader
        badge={<Badge variant="blue">Consent-Based Family Portal</Badge>}
        title="Parent Decision-Support Dashboard"
        description="A transparent space for parents and students to review recommended careers, education requirements, cost awareness, and learning roadmaps together — strictly with student consent."
        actions={
          <Link to="/comparison">
            <Button variant="outline">
              <GitCompare className="h-4 w-4" />
              Compare Career Pathways
            </Button>
          </Link>
        }
      />

      {/* Privacy Promise */}
      <Alert variant="info" className="mb-5" title="Privacy & Consent Protection">
        Parents can <strong>never</strong> view a student’s account without an explicit share code and student approval. Private AI chatbot conversations are always kept strictly confidential to the student.
      </Alert>

      {feedback && (
        <Alert variant={feedback.type} className="mb-5">
          {feedback.text}
        </Alert>
      )}

      {!user ? (
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="p-6 space-y-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-brand-purple">
              <Lock className="h-5 w-5" />
            </div>
            <h3 className="font-display text-lg font-bold text-navy-900">Sign in for live consent sharing</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Create a Student account to generate your private Parent Share Code, or a Parent account to request view-only access to your child’s approved summary.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <Link to="/login"><Button variant="brand">Sign In</Button></Link>
              <Link to="/register"><Button variant="outline">Register as Parent / Student</Button></Link>
            </div>
          </Card>

          <Card className="p-6 space-y-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <Users className="h-5 w-5" />
            </div>
            <h3 className="font-display text-lg font-bold text-navy-900">What Parents See (Once Approved)</h3>
            <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
              <li>Student’s shared aptitude & interest summary scores</li>
              <li>Recommended degree, diploma, ITI & vocational pathways</li>
              <li>Education eligibility, duration & transparent cost notes</li>
              <li>Required skills & learning roadmap milestones</li>
              <li>Suggested family discussion points for balanced decisions</li>
            </ul>
          </Card>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Student side: Share Code & Pending Requests */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-teal-600" />
                  For Students: Manage Parent Access
                </CardTitle>
                <CardDescription>Share your code only with a trusted parent or guardian.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {profile?.role === 'student' && (
                  <div className="flex items-center justify-between rounded-xl bg-navy-900 px-4 py-3 text-white">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-slate-300">Your Share Code</p>
                      <p className="font-mono text-lg font-bold tracking-widest">
                        {profile.parent_share_code || '--------'}
                      </p>
                    </div>
                    <Button variant="secondary" size="sm" onClick={copyCode}>
                      {copied ? <Check className="h-3.5 w-3.5 text-teal-700" /> : <Copy className="h-3.5 w-3.5" />}
                      {copied ? 'Copied' : 'Copy Code'}
                    </Button>
                  </div>
                )}

                {loadingLinks ? (
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Loader2 className="h-4 w-4 animate-spin" /> Loading requests...
                  </div>
                ) : incomingForStudent.length === 0 ? (
                  <p className="text-xs text-slate-500 rounded-xl border border-dashed border-slate-200 p-4 text-center">
                    No parent access requests yet.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {incomingForStudent.map((link) => (
                      <div key={link.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 p-3">
                        <div>
                          <p className="text-sm font-semibold text-navy-900">{link.relationship_label}</p>
                          <Badge
                            variant={
                              link.status === 'approved' ? 'teal' : link.status === 'pending' ? 'amber' : 'red'
                            }
                            className="mt-1 capitalize"
                          >
                            {link.status}
                          </Badge>
                        </div>
                        <div className="flex gap-2">
                          {link.status !== 'approved' && (
                            <Button size="sm" variant="brand" onClick={() => handleUpdateLinkStatus(link.id, 'approved')}>
                              <Check className="h-3.5 w-3.5" /> Approve
                            </Button>
                          )}
                          {link.status !== 'revoked' && (
                            <Button size="sm" variant="outline" onClick={() => handleUpdateLinkStatus(link.id, 'revoked')}>
                              <X className="h-3.5 w-3.5" /> Revoke
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Parent side: Request Link */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserPlus className="h-5 w-5 text-brand-purple" />
                  For Parents: Link a Student Profile
                </CardTitle>
                <CardDescription>Enter the 8-character code shared by your child to request access.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <form onSubmit={handleRequestLink} className="space-y-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="shareCode">Student Share Code</Label>
                    <Input
                      id="shareCode"
                      placeholder="e.g., A1B2C3D4"
                      value={shareCodeInput}
                      onChange={(e) => setShareCodeInput(e.target.value.toUpperCase())}
                      className="font-mono uppercase tracking-wider"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="relLabel">Relationship Label</Label>
                    <Input
                      id="relLabel"
                      placeholder="e.g., Mother, Father, Guardian"
                      value={relationLabel}
                      onChange={(e) => setRelationLabel(e.target.value)}
                    />
                  </div>
                  <Button type="submit" variant="brand" className="w-full" disabled={submitting}>
                    {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                    Request Consent-Based Access
                  </Button>
                </form>

                {outgoingForParent.length > 0 && (
                  <div className="pt-2 border-t border-slate-100 space-y-2">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">My Linked Requests</p>
                    {outgoingForParent.map((link) => (
                      <div key={link.id} className="flex items-center justify-between rounded-xl border border-slate-200 p-3">
                        <div>
                          <p className="text-sm font-semibold text-navy-900">Student Profile</p>
                          <Badge
                            variant={link.status === 'approved' ? 'teal' : link.status === 'pending' ? 'amber' : 'red'}
                            className="capitalize mt-1"
                          >
                            {link.status}
                          </Badge>
                        </div>
                        {link.status === 'approved' && (
                          <Button size="sm" variant="default" onClick={() => openSharedStudent(link.student_id)}>
                            {loadingView ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : 'View Shared Report'}
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Shared Student Decision Support View */}
          {selectedView && (
            <Card className="p-6 space-y-6 border-brand-purple/30">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <Badge variant="teal" className="mb-1">Approved Student View (Read-Only)</Badge>
                  <h2 className="font-display text-2xl font-bold text-navy-900">{selectedView.studentName}</h2>
                  <p className="text-sm text-slate-600">
                    {selectedView.educationLevel} • {selectedView.stream} • Budget: {selectedView.financialTier}
                  </p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setSelectedView(null)}>
                  Close View
                </Button>
              </div>

              {selectedView.shareSummary && selectedView.assessments.length > 0 && (
                <div>
                  <h3 className="font-display text-base font-bold text-navy-900 mb-3">Shared Assessment Overview</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {selectedView.assessments.map((a) => (
                      <div key={a.id} className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2">
                        <p className="text-xs font-bold uppercase text-brand-purple">{a.assessment_type} self-check</p>
                        <div className="space-y-1 text-xs">
                          {Object.entries(a.domain_scores).map(([k, v]) => (
                            <div key={k} className="flex justify-between">
                              <span className="text-slate-700">{k}</span>
                              <span className="font-bold text-navy-900">{v}/100</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedView.careerOptions.length > 0 && (
                <div>
                  <h3 className="font-display text-base font-bold text-navy-900 mb-3">Recommended Career Options</h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    {selectedView.careerOptions.map((c) => (
                      <div key={c.id} className="rounded-xl border border-slate-200 p-4 space-y-2">
                        <div className="flex justify-between items-center gap-2">
                          <p className="font-bold text-navy-900">{c.title}</p>
                          <Badge variant="purple">{c.pathway_type.split(' ')[0]}</Badge>
                        </div>
                        <p className="text-xs text-slate-600">{c.summary}</p>
                        <p className="text-xs text-slate-500"><strong>Duration:</strong> {c.estimated_duration}</p>
                        <p className="text-xs text-amber-900 bg-amber-50 rounded-lg p-2">
                          <strong>Cost note:</strong> {c.estimated_cost_note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedView.shareRoadmap && selectedView.milestones.length > 0 && (
                <div>
                  <h3 className="font-display text-base font-bold text-navy-900 mb-3">Learning Roadmap Progress</h3>
                  <div className="space-y-2">
                    {selectedView.milestones.map((m) => (
                      <div key={m.id} className="flex items-center gap-2.5 text-sm rounded-lg border border-slate-100 bg-slate-50 px-3 py-2">
                        <CheckCircle2 className={`h-4 w-4 ${m.is_completed ? 'text-teal-600' : 'text-slate-300'}`} />
                        <span className="font-medium text-navy-900">{m.title}</span>
                        <Badge variant="outline" className="ml-auto capitalize">{m.stage}</Badge>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedView.shareSkills && selectedView.skillGaps.length > 0 && (
                <div>
                  <h3 className="font-display text-base font-bold text-navy-900 mb-2">Shared Skill Priorities</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedView.skillGaps.map((s) => (
                      <Badge key={s.id} variant={s.gap_status === 'existing' ? 'teal' : 'amber'}>
                        {s.skill_name} ({s.gap_status})
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          )}
        </div>
      )}
    </AppLayout>
  );
}
