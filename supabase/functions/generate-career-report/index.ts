// Supabase Edge Function: generate-career-report
// Generates a structured, real Gemini AI career report and stores it in PostgreSQL.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.4';
import { corsHeaders, jsonResponse } from '../_shared/cors.ts';
import { callGemini } from '../_shared/gemini.ts';

interface StructuredReport {
  executive_summary: string;
  assessment_interpretation: string;
  career_options: Array<{
    title: string;
    category: string;
    pathway_type: string;
    fit_label: string;
    match_score: number;
    summary: string;
    why_it_matches: string;
    required_skills: string[];
    educational_qualifications: string[];
    alternative_paths: string[];
    vocational_options: string[];
    estimated_duration: string;
    estimated_cost_note: string;
    advantages: string[];
    limitations: string[];
    discussion_points: string[];
  }>;
  skill_gaps: Array<{
    skill_name: string;
    category: string;
    gap_status: 'existing' | 'missing' | 'recommended';
    priority: 'high' | 'medium' | 'low';
    reason: string;
    suggested_action: string;
  }>;
  learning_roadmap: {
    title: string;
    target_career: string;
    estimated_total_timeline: string;
    overview: string;
    milestones: Array<{
      stage: 'beginner' | 'intermediate' | 'advanced';
      title: string;
      description: string;
      estimated_duration: string;
      suggested_projects: string[];
      learning_resources: string[];
    }>;
  };
  vocational_suggestions: Array<{
    pathway_name: string;
    pathway_type: string;
    body_or_framework: string;
    how_it_helps: string;
    mobility_note: string;
  }>;
  family_decision_support: {
    summary: string;
    cost_awareness_note: string;
    key_discussion_points: string[];
    parent_guidance_tips: string[];
  };
}

function asStringArray(value: unknown, fallback: string[] = []): string[] {
  if (!Array.isArray(value)) return fallback;
  return value.map((item) => String(item).trim()).filter(Boolean).slice(0, 12);
}

function validateStructuredReport(raw: unknown): StructuredReport {
  if (!raw || typeof raw !== 'object') {
    throw new Error('AI response was not a valid JSON object.');
  }
  const obj = raw as Record<string, unknown>;

  if (!Array.isArray(obj.career_options) || obj.career_options.length < 3) {
    throw new Error('AI response did not include at least 3 career recommendations.');
  }

  const career_options = obj.career_options.slice(0, 5).map((item) => {
    const c = (item ?? {}) as Record<string, unknown>;
    const scoreRaw = Number(c.match_score ?? 75);
    return {
      title: String(c.title ?? 'Recommended Career').trim(),
      category: String(c.category ?? 'Technology & Skilling').trim(),
      pathway_type: String(c.pathway_type ?? 'Degree / Diploma / Vocational').trim(),
      fit_label: String(c.fit_label ?? 'Good Match').trim(),
      match_score: Number.isFinite(scoreRaw) ? Math.min(100, Math.max(40, Math.round(scoreRaw))) : 75,
      summary: String(c.summary ?? '').trim(),
      why_it_matches: String(c.why_it_matches ?? '').trim(),
      required_skills: asStringArray(c.required_skills),
      educational_qualifications: asStringArray(c.educational_qualifications),
      alternative_paths: asStringArray(c.alternative_paths),
      vocational_options: asStringArray(c.vocational_options),
      estimated_duration: String(c.estimated_duration ?? 'Varies by pathway').trim(),
      estimated_cost_note: String(
        c.estimated_cost_note ?? 'Costs vary significantly between government and private institutions; verify directly on official portals.'
      ).trim(),
      advantages: asStringArray(c.advantages),
      limitations: asStringArray(c.limitations),
      discussion_points: asStringArray(c.discussion_points),
    };
  });

  const skill_gaps = (Array.isArray(obj.skill_gaps) ? obj.skill_gaps : []).slice(0, 18).map((item) => {
    const s = (item ?? {}) as Record<string, unknown>;
    const statusRaw = String(s.gap_status ?? 'recommended').toLowerCase();
    const priorityRaw = String(s.priority ?? 'medium').toLowerCase();
    return {
      skill_name: String(s.skill_name ?? 'Skill').trim(),
      category: String(s.category ?? 'Technical').trim(),
      gap_status: (['existing', 'missing', 'recommended'].includes(statusRaw)
        ? statusRaw
        : 'recommended') as 'existing' | 'missing' | 'recommended',
      priority: (['high', 'medium', 'low'].includes(priorityRaw)
        ? priorityRaw
        : 'medium') as 'high' | 'medium' | 'low',
      reason: String(s.reason ?? '').trim(),
      suggested_action: String(s.suggested_action ?? '').trim(),
    };
  });

  const rm = (obj.learning_roadmap ?? {}) as Record<string, unknown>;
  const rawMilestones = Array.isArray(rm.milestones) ? rm.milestones : [];
  const milestones = rawMilestones.slice(0, 12).map((item) => {
    const m = (item ?? {}) as Record<string, unknown>;
    const stageRaw = String(m.stage ?? 'beginner').toLowerCase();
    return {
      stage: (['beginner', 'intermediate', 'advanced'].includes(stageRaw)
        ? stageRaw
        : 'beginner') as 'beginner' | 'intermediate' | 'advanced',
      title: String(m.title ?? 'Learning Milestone').trim(),
      description: String(m.description ?? '').trim(),
      estimated_duration: String(m.estimated_duration ?? '2–4 weeks').trim(),
      suggested_projects: asStringArray(m.suggested_projects),
      learning_resources: asStringArray(m.learning_resources),
    };
  });

  const vocational_suggestions = (Array.isArray(obj.vocational_suggestions) ? obj.vocational_suggestions : [])
    .slice(0, 8)
    .map((item) => {
      const v = (item ?? {}) as Record<string, unknown>;
      return {
        pathway_name: String(v.pathway_name ?? '').trim(),
        pathway_type: String(v.pathway_type ?? 'Skill-Based').trim(),
        body_or_framework: String(v.body_or_framework ?? 'Verify via NCVET / Skill India Digital Hub').trim(),
        how_it_helps: String(v.how_it_helps ?? '').trim(),
        mobility_note: String(v.mobility_note ?? '').trim(),
      };
    })
    .filter((v) => v.pathway_name.length > 0);

  const fds = (obj.family_decision_support ?? {}) as Record<string, unknown>;

  return {
    executive_summary: String(obj.executive_summary ?? '').trim(),
    assessment_interpretation: String(obj.assessment_interpretation ?? '').trim(),
    career_options,
    skill_gaps,
    learning_roadmap: {
      title: String(rm.title ?? 'Personalised Career Learning Roadmap').trim(),
      target_career: String(rm.target_career ?? career_options[0].title).trim(),
      estimated_total_timeline: String(rm.estimated_total_timeline ?? '6–12 months foundational plan').trim(),
      overview: String(rm.overview ?? '').trim(),
      milestones,
    },
    vocational_suggestions,
    family_decision_support: {
      summary: String(fds.summary ?? '').trim(),
      cost_awareness_note: String(
        fds.cost_awareness_note ??
          'Fee ranges vary widely by state, institution type (government vs private), and scholarships. Verify official fees before deciding.'
      ).trim(),
      key_discussion_points: asStringArray(fds.key_discussion_points),
      parent_guidance_tips: asStringArray(fds.parent_guidance_tips),
    },
  };
}

const SYSTEM_INSTRUCTION = `You are AI Career Compass, a responsible, beginner-friendly Indian career counsellor specializing in both traditional higher education and vocational/skill-based education pathways (ITI under DGT/NCVET, Polytechnic Diplomas, NSQF-aligned qualifications, NAPS apprenticeships, Skill India Digital Hub courses, and B.Tech/degree options).

CRITICAL RULES:
1. Return ONLY valid JSON matching the requested schema. No markdown fences or extra text.
2. Recommend 3 to 5 genuinely distinct, realistic career options tailored to the student's profile, constraints, and assessment scores. Include at least one strong vocational/diploma/hands-on pathway alongside academic pathways where relevant.
3. NEVER fabricate guaranteed salaries, placement percentages, job guarantees, or fake government scheme names. Frame cost notes cautiously (government vs private variance, verify on official portals).
4. Mention real Indian frameworks accurately (NCVET, DGT, ITI, NSQF, NCrF, NAPS, Skill India Digital Hub, AICTE Diploma) without inventing specific fake course codes.
5. Emphasize clearly that these recommendations are guidance for exploration and family discussion, NOT final decisions or validated psychometric diagnoses.
6. Write clearly and warmly so first-year students and parents with non-technical backgrounds can understand everything.`;

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return jsonResponse({ error: 'Missing Authorization header. Please sign in first.' }, 401);
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? '';
    const supabaseAnonKey = Deno.env.get('SUPABASE_ANON_KEY') ?? '';
    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } },
    });

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return jsonResponse({ error: 'Session expired or invalid. Please sign in again.' }, 401);
    }

    const payload = await req.json().catch(() => ({}));
    const optionalAssessmentId = typeof payload?.assessment_id === 'string' ? payload.assessment_id : null;

    // Load student profile
    const { data: profile, error: profileErr } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (profileErr || !profile) {
      return jsonResponse({ error: 'Could not load your student profile. Please complete your profile first.' }, 400);
    }

    // Load latest completed assessments (aptitude & interest)
    const { data: assessments } = await supabase
      .from('assessments')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(10);

    const aptitudeAssessment = assessments?.find((a) => a.assessment_type === 'aptitude' && a.status === 'completed');
    const interestAssessment = assessments?.find((a) => a.assessment_type === 'interest' && a.status === 'completed');
    const primaryAssessmentId =
      optionalAssessmentId || aptitudeAssessment?.id || interestAssessment?.id || assessments?.[0]?.id || null;

    if (!aptitudeAssessment && !interestAssessment) {
      return jsonResponse(
        { error: 'Please complete at least one Aptitude or Interest Assessment before generating AI recommendations.' },
        400
      );
    }

    const promptText = `Analyze this Indian student's profile and self-reflection assessment results, and return ONLY valid JSON matching the exact schema below.

STUDENT PROFILE:
- Name: ${profile.full_name || 'Student'}
- Education Level: ${profile.education_level}
- Stream: ${profile.stream}
- Academic Performance: ${profile.academic_performance || 'Not specified'}
- State / Region: ${profile.state_region || 'India'} (${profile.city_type})
- Financial Constraint / Budget Preference: ${profile.financial_tier}
- Preferred Pathway Focus: ${profile.preferred_pathway_focus}
- Work Preference: ${profile.work_preference}
- Existing Skills: ${(profile.existing_skills || []).join(', ') || 'Beginner / Not listed yet'}
- Interests: ${(profile.interests || []).join(', ') || 'Exploring options'}
- Stated Career Goals: ${profile.career_goals || 'Open to guidance'}

APTITUDE SELF-CHECK SCORES (out of 100 — exploration indicator, NOT a psychometric test):
${JSON.stringify(aptitudeAssessment?.domain_scores ?? {}, null, 2)}

INTEREST & PREFERENCE SCORES (out of 100):
${JSON.stringify(interestAssessment?.domain_scores ?? {}, null, 2)}

REQUIRED JSON SCHEMA:
{
  "executive_summary": "3-4 warm, clear sentences summarizing the student's strengths and direction",
  "assessment_interpretation": "2-3 sentences interpreting aptitude + interest patterns honestly with a note that this is exploratory guidance",
  "career_options": [
    {
      "title": "Career title",
      "category": "e.g., AI & Software, Electrical & Automation, Healthcare Tech, Design & Media, Green Energy, Skilled Trades",
      "pathway_type": "Traditional Degree | Polytechnic Diploma | ITI / Vocational | Hybrid (Degree + Skill Certifications)",
      "fit_label": "Strong Match | Promising Option | Alternative Pathway",
      "match_score": 88,
      "summary": "2 sentences explaining the role",
      "why_it_matches": "Specific link to student profile & assessment scores",
      "required_skills": ["skill1", "skill2", "skill3", "skill4"],
      "educational_qualifications": ["qualification1", "qualification2"],
      "alternative_paths": ["alt1", "alt2"],
      "vocational_options": ["ITI / Diploma / NAPS / SIDH option"],
      "estimated_duration": "e.g., 2 years (ITI) or 3 years (Diploma) or 4 years (B.Tech)",
      "estimated_cost_note": "Cautious note about government vs private fees without fabricating exact guarantees",
      "advantages": ["adv1", "adv2"],
      "limitations": ["lim1", "lim2"],
      "discussion_points": ["question for student and parents to discuss"]
    }
  ],
  "skill_gaps": [
    {
      "skill_name": "Name",
      "category": "Core Technical | Foundational | Soft Skill | Digital Tool",
      "gap_status": "existing | missing | recommended",
      "priority": "high | medium | low",
      "reason": "Why it matters",
      "suggested_action": "Practical beginner step"
    }
  ],
  "learning_roadmap": {
    "title": "Roadmap title",
    "target_career": "Top recommended career title",
    "estimated_total_timeline": "e.g., 9–12 months foundational journey",
    "overview": "2 sentences summarizing the journey",
    "milestones": [
      {
        "stage": "beginner | intermediate | advanced",
        "title": "Milestone title",
        "description": "What to learn",
        "estimated_duration": "e.g., 4 weeks",
        "suggested_projects": ["hands-on project"],
        "learning_resources": ["reputable free/official resource type like NPTEL, SWAYAM, Skill India Digital Hub, official docs"]
      }
    ]
  },
  "vocational_suggestions": [
    {
      "pathway_name": "Pathway or qualification area",
      "pathway_type": "ITI | Polytechnic Diploma | Apprenticeship (NAPS) | Certification (NSQF/SIDH)",
      "body_or_framework": "NCVET / DGT / AICTE / MSDE",
      "how_it_helps": "Practical benefit",
      "mobility_note": "How students can progress further (e.g., lateral entry or NCrF credits)"
    }
  ],
  "family_decision_support": {
    "summary": "Balanced overview for parents and student",
    "cost_awareness_note": "Transparent reminder about fees, scholarships, and government options",
    "key_discussion_points": ["point1", "point2", "point3", "point4"],
    "parent_guidance_tips": ["tip1", "tip2", "tip3"]
  }
}`;

    const { text, modelUsed } = await callGemini({
      systemInstruction: SYSTEM_INSTRUCTION,
      contents: [{ role: 'user', parts: [{ text: promptText }] }],
      temperature: 0.45,
      responseMimeType: 'application/json',
    });

    let parsedJson: unknown;
    try {
      const cleaned = text.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
      parsedJson = JSON.parse(cleaned);
    } catch {
      return jsonResponse(
        { error: 'Gemini returned a response that could not be parsed cleanly. Please click Regenerate to try again.' },
        502
      );
    }

    const validated = validateStructuredReport(parsedJson);

    // Persist report
    const { data: reportRow, error: reportErr } = await supabase
      .from('career_reports')
      .insert({
        user_id: user.id,
        assessment_id: primaryAssessmentId,
        model_used: modelUsed,
        executive_summary: validated.executive_summary,
        assessment_interpretation: validated.assessment_interpretation,
        vocational_suggestions: validated.vocational_suggestions,
        family_decision_support: validated.family_decision_support,
        raw_structured_response: validated,
      })
      .select()
      .single();

    if (reportErr || !reportRow) {
      throw new Error(`Failed to save career report: ${reportErr?.message}`);
    }

    // Persist career options
    const optionsToInsert = validated.career_options.map((opt, idx) => ({
      report_id: reportRow.id,
      user_id: user.id,
      ...opt,
      display_order: idx,
    }));
    const { data: insertedOptions, error: optErr } = await supabase
      .from('career_options')
      .insert(optionsToInsert)
      .select();
    if (optErr) throw new Error(`Failed to save career options: ${optErr.message}`);

    // Persist skill gaps
    let insertedSkills = [];
    if (validated.skill_gaps.length > 0) {
      const { data: skillsData, error: skillErr } = await supabase
        .from('skill_gap_analysis')
        .insert(
          validated.skill_gaps.map((s) => ({
            report_id: reportRow.id,
            user_id: user.id,
            ...s,
          }))
        )
        .select();
      if (skillErr) throw new Error(`Failed to save skill gaps: ${skillErr.message}`);
      insertedSkills = skillsData ?? [];
    }

    // Persist learning roadmap + milestones
    const { data: roadmapRow, error: rmErr } = await supabase
      .from('learning_roadmaps')
      .insert({
        report_id: reportRow.id,
        user_id: user.id,
        title: validated.learning_roadmap.title,
        target_career: validated.learning_roadmap.target_career,
        estimated_total_timeline: validated.learning_roadmap.estimated_total_timeline,
        overview: validated.learning_roadmap.overview,
      })
      .select()
      .single();
    if (rmErr || !roadmapRow) throw new Error(`Failed to save learning roadmap: ${rmErr?.message}`);

    let insertedMilestones = [];
    if (validated.learning_roadmap.milestones.length > 0) {
      const { data: msData, error: msErr } = await supabase
        .from('roadmap_milestones')
        .insert(
          validated.learning_roadmap.milestones.map((m, idx) => ({
            roadmap_id: roadmapRow.id,
            user_id: user.id,
            ...m,
            milestone_order: idx,
          }))
        )
        .select();
      if (msErr) throw new Error(`Failed to save milestones: ${msErr.message}`);
      insertedMilestones = msData ?? [];
    }

    return jsonResponse({
      report: reportRow,
      career_options: insertedOptions ?? [],
      skill_gaps: insertedSkills,
      roadmap: roadmapRow,
      milestones: insertedMilestones,
      model_used: modelUsed,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unexpected server error.';
    return jsonResponse({ error: message }, 500);
  }
});
