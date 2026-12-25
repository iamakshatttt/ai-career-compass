import React, { useEffect, useState } from 'react';
import { Check, Copy, Loader2, Plus, Save, ShieldCheck, X } from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { PageHeader } from '@/components/common/PageHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input, Label, Select, Textarea } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Alert } from '@/components/ui/alert';
import { Switch } from '@/components/ui/progress';
import { useAuth } from '@/contexts/AuthContext';

export function ProfilePage() {
  const { profile, updateProfile } = useAuth();

  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('');
  const [educationLevel, setEducationLevel] = useState('Class 12');
  const [stream, setStream] = useState('Science / Technical');
  const [boardOrUniversity, setBoardOrUniversity] = useState('');
  const [stateRegion, setStateRegion] = useState('');
  const [cityType, setCityType] = useState('Tier 2 / Town');
  const [academicPerformance, setAcademicPerformance] = useState('');
  const [financialTier, setFinancialTier] = useState('Moderate Budget (Under ₹1L/year)');
  const [pathwayFocus, setPathwayFocus] = useState('Open to All Pathways (Degree, Diploma, ITI, Skill-Based)');
  const [workPreference, setWorkPreference] = useState('Hybrid (Lab / Office + Practical Work)');
  const [careerGoals, setCareerGoals] = useState('');
  const [existingSkills, setExistingSkills] = useState<string[]>([]);
  const [interests, setInterests] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState('');
  const [interestInput, setInterestInput] = useState('');
  const [shareProfileSummary, setShareProfileSummary] = useState(true);
  const [shareRoadmap, setShareRoadmap] = useState(true);
  const [shareSkillGaps, setShareSkillGaps] = useState(true);

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    if (!profile) return;
    setFullName(profile.full_name || '');
    setAge(profile.age ? String(profile.age) : '');
    setEducationLevel(profile.education_level || 'Class 12');
    setStream(profile.stream || 'Science / Technical');
    setBoardOrUniversity(profile.board_or_university || '');
    setStateRegion(profile.state_region || '');
    setCityType(profile.city_type || 'Tier 2 / Town');
    setAcademicPerformance(profile.academic_performance || '');
    setFinancialTier(profile.financial_tier || 'Moderate Budget (Under ₹1L/year)');
    setPathwayFocus(
      profile.preferred_pathway_focus || 'Open to All Pathways (Degree, Diploma, ITI, Skill-Based)'
    );
    setWorkPreference(profile.work_preference || 'Hybrid (Lab / Office + Practical Work)');
    setCareerGoals(profile.career_goals || '');
    setExistingSkills(profile.existing_skills || []);
    setInterests(profile.interests || []);
    setShareProfileSummary(Boolean(profile.share_profile_summary));
    setShareRoadmap(Boolean(profile.share_roadmap_with_parent));
    setShareSkillGaps(Boolean(profile.share_skill_gaps_with_parent));
  }, [profile]);

  const addTag = (value: string, list: string[], setter: (v: string[]) => void, clear: () => void) => {
    const trimmed = value.trim();
    if (!trimmed || list.some((i) => i.toLowerCase() === trimmed.toLowerCase())) {
      clear();
      return;
    }
    setter([...list, trimmed]);
    clear();
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    if (fullName.trim().length < 2) {
      setMessage({ type: 'error', text: 'Please enter your full name.' });
      return;
    }
    setSaving(true);
    const parsedAge = age.trim() ? Number(age) : null;
    const { error } = await updateProfile({
      full_name: fullName.trim(),
      age: parsedAge && parsedAge >= 12 && parsedAge <= 80 ? parsedAge : null,
      education_level: educationLevel,
      stream,
      board_or_university: boardOrUniversity.trim(),
      state_region: stateRegion.trim(),
      city_type: cityType,
      academic_performance: academicPerformance.trim(),
      financial_tier: financialTier,
      preferred_pathway_focus: pathwayFocus,
      work_preference: workPreference,
      career_goals: careerGoals.trim(),
      existing_skills: existingSkills,
      interests,
      share_profile_summary: shareProfileSummary,
      share_roadmap_with_parent: shareRoadmap,
      share_skill_gaps_with_parent: shareSkillGaps,
    });
    setSaving(false);
    setMessage(
      error
        ? { type: 'error', text: error }
        : { type: 'success', text: 'Your student profile has been saved securely to Supabase!' }
    );
  };

  const copyShareCode = async () => {
    if (!profile?.parent_share_code) return;
    await navigator.clipboard.writeText(profile.parent_share_code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <AppLayout>
      <ProtectedRoute>
        <PageHeader
          badge={<Badge variant="navy">Personal Profile</Badge>}
          title="Student Profile & Preferences"
          description="Gemini AI uses this academic, financial, and interest profile to tailor realistic recommendations and vocational pathways for you."
        />

        {message && (
          <Alert variant={message.type} className="mb-5">
            {message.text}
          </Alert>
        )}

        <form onSubmit={handleSave} className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <Card>
              <CardHeader>
                <CardTitle>Academic Background</CardTitle>
                <CardDescription>Helps match realistic eligibility and entry pathways.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="p-name">Full Name</Label>
                  <Input id="p-name" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="p-age">Age</Label>
                  <Input
                    id="p-age"
                    type="number"
                    min={12}
                    max={80}
                    placeholder="e.g., 18"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="p-edu">Current Education Level</Label>
                  <Select id="p-edu" value={educationLevel} onChange={(e) => setEducationLevel(e.target.value)}>
                    <option>Class 10</option>
                    <option>Class 11–12</option>
                    <option>Class 12</option>
                    <option>ITI Trainee / Graduate</option>
                    <option>Polytechnic Diploma</option>
                    <option>B.Tech / B.E. (1st Year)</option>
                    <option>B.Tech / B.E. (2nd–4th Year)</option>
                    <option>Undergraduate (Other Stream)</option>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="p-stream">Stream / Branch</Label>
                  <Select id="p-stream" value={stream} onChange={(e) => setStream(e.target.value)}>
                    <option>Science / Technical</option>
                    <option>Computer Science / AI</option>
                    <option>Mechanical / Electrical / Electronics</option>
                    <option>Commerce / Business</option>
                    <option>Arts / Humanities / Design</option>
                    <option>Vocational / Skill Stream</option>
                    <option>Undecided / Exploring</option>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="p-board">Board / University (Optional)</Label>
                  <Input
                    id="p-board"
                    placeholder="e.g., CBSE, State Board, AKTU"
                    value={boardOrUniversity}
                    onChange={(e) => setBoardOrUniversity(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="p-perf">Academic Performance Summary</Label>
                  <Input
                    id="p-perf"
                    placeholder="e.g., 78% in Class 12, strong in practical labs"
                    value={academicPerformance}
                    onChange={(e) => setAcademicPerformance(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="p-state">State / Region</Label>
                  <Input
                    id="p-state"
                    placeholder="e.g., Maharashtra, Uttar Pradesh"
                    value={stateRegion}
                    onChange={(e) => setStateRegion(e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Constraints, Interests & Goals</CardTitle>
                <CardDescription>Share practical constraints so options remain realistic for your family.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="p-city">Location Type</Label>
                    <Select id="p-city" value={cityType} onChange={(e) => setCityType(e.target.value)}>
                      <option>Metro / Tier 1 City</option>
                      <option>Tier 2 / Town</option>
                      <option>Tier 3 / Rural Area</option>
                    </Select>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="p-budget">Family Budget Preference</Label>
                    <Select id="p-budget" value={financialTier} onChange={(e) => setFinancialTier(e.target.value)}>
                      <option>Low-Cost / Government Focus (Under ₹30k/year)</option>
                      <option>Moderate Budget (Under ₹1L/year)</option>
                      <option>Flexible / Open to Scholarships & Loans</option>
                      <option>Earn-While-You-Learn / Apprenticeship Priority</option>
                    </Select>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="p-path">Pathway Focus</Label>
                    <Select id="p-path" value={pathwayFocus} onChange={(e) => setPathwayFocus(e.target.value)}>
                      <option>Open to All Pathways (Degree, Diploma, ITI, Skill-Based)</option>
                      <option>Vocational, ITI & Hands-On Trades</option>
                      <option>Polytechnic Diploma & Lateral Entry</option>
                      <option>Degree + Industry Certifications</option>
                    </Select>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="p-work">Work Environment Preference</Label>
                    <Select id="p-work" value={workPreference} onChange={(e) => setWorkPreference(e.target.value)}>
                      <option>Hybrid (Lab / Office + Practical Work)</option>
                      <option>Computer / Software Workspace</option>
                      <option>Workshop / Field / Hands-On Technical</option>
                      <option>People-Facing / Studio / Community</option>
                    </Select>
                  </div>
                </div>

                {/* Skills Tags */}
                <div className="space-y-2">
                  <Label>Existing Skills</Label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="e.g., Basic Python, Excel, Wiring, Canva"
                      value={skillInput}
                      onChange={(e) => setSkillInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addTag(skillInput, existingSkills, setExistingSkills, () => setSkillInput(''));
                        }
                      }}
                    />
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => addTag(skillInput, existingSkills, setExistingSkills, () => setSkillInput(''))}
                    >
                      <Plus className="h-4 w-4" /> Add
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {existingSkills.map((skill) => (
                      <Badge key={skill} variant="blue" className="pr-1.5">
                        {skill}
                        <button
                          type="button"
                          onClick={() => setExistingSkills(existingSkills.filter((s) => s !== skill))}
                          className="ml-1 rounded-full hover:bg-blue-200/70 p-0.5"
                          aria-label={`Remove ${skill}`}
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Interests Tags */}
                <div className="space-y-2">
                  <Label>Interests</Label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="e.g., AI Tools, Solar Energy, Robotics, Design"
                      value={interestInput}
                      onChange={(e) => setInterestInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addTag(interestInput, interests, setInterests, () => setInterestInput(''));
                        }
                      }}
                    />
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => addTag(interestInput, interests, setInterests, () => setInterestInput(''))}
                    >
                      <Plus className="h-4 w-4" /> Add
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {interests.map((item) => (
                      <Badge key={item} variant="purple" className="pr-1.5">
                        {item}
                        <button
                          type="button"
                          onClick={() => setInterests(interests.filter((s) => s !== item))}
                          className="ml-1 rounded-full hover:bg-indigo-200/70 p-0.5"
                          aria-label={`Remove ${item}`}
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="p-goals">Career Goals (In your own words)</Label>
                  <Textarea
                    id="p-goals"
                    placeholder="e.g., I want a stable, practical tech career in AI or electronics without putting heavy financial pressure on my parents."
                    value={careerGoals}
                    onChange={(e) => setCareerGoals(e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button type="submit" variant="brand" size="lg" disabled={saving}>
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Save Profile Changes
              </Button>
            </div>
          </div>

          {/* Right Column: Parent Sharing Code & Consent */}
          <div className="space-y-6 lg:col-span-4">
            <Card className="bg-navy-900 text-white border-0 p-6 space-y-4">
              <div className="flex items-center gap-2 text-teal-300 text-xs font-semibold">
                <ShieldCheck className="h-4 w-4" />
                Consent-Based Family Sharing
              </div>
              <h3 className="font-display text-lg font-bold">Your Parent Share Code</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Share this code with a parent/guardian so they can request view-only access. They can only see approved items AFTER you approve them on the Parent Dashboard or Settings page.
              </p>
              <div className="flex items-center justify-between rounded-xl border border-white/20 bg-white/10 px-4 py-3">
                <span className="font-mono text-lg font-bold tracking-widest text-white">
                  {profile?.parent_share_code || '--------'}
                </span>
                <button
                  type="button"
                  onClick={copyShareCode}
                  className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-white/25"
                >
                  {copiedCode ? <Check className="h-3.5 w-3.5 text-teal-300" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedCode ? 'Copied' : 'Copy'}
                </button>
              </div>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Parent Visibility Controls</CardTitle>
                <CardDescription>Private AI chat history is never shared with parents.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-navy-900">Assessment Summary</p>
                    <p className="text-xs text-slate-500">Share domain score overview</p>
                  </div>
                  <Switch
                    checked={shareProfileSummary}
                    onCheckedChange={setShareProfileSummary}
                    label="Share assessment summary"
                  />
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-navy-900">Skill Gap Analysis</p>
                    <p className="text-xs text-slate-500">Share required & missing skills</p>
                  </div>
                  <Switch
                    checked={shareSkillGaps}
                    onCheckedChange={setShareSkillGaps}
                    label="Share skill gap analysis"
                  />
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-navy-900">Learning Roadmap</p>
                    <p className="text-xs text-slate-500">Share stages & progress</p>
                  </div>
                  <Switch
                    checked={shareRoadmap}
                    onCheckedChange={setShareRoadmap}
                    label="Share learning roadmap"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </form>
      </ProtectedRoute>
    </AppLayout>
  );
}
