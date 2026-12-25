-- ============================================================================
-- AI Career Compass — Complete Initial Database Schema & RLS
-- Run this script in Supabase Dashboard -> SQL Editor -> New Query -> Run
-- ============================================================================

-- Enable UUID generation helper
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- 1. HELPER FUNCTIONS (Timestamp Trigger + Safe Role/Consent Checks)
-- ============================================================================

CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.generate_share_code()
RETURNS TEXT
LANGUAGE sql
SET search_path = public
AS $$
  SELECT UPPER(SUBSTRING(REPLACE(gen_random_uuid()::TEXT, '-', '') FROM 1 FOR 8));
$$;

-- ============================================================================
-- 2. TABLES (All 10 Required Tables)
-- ============================================================================

-- 2.1 profiles
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL DEFAULT '',
  email TEXT,
  role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'parent', 'admin')),
  age INTEGER CHECK (age IS NULL OR (age >= 12 AND age <= 80)),
  education_level TEXT NOT NULL DEFAULT 'Class 12',
  stream TEXT NOT NULL DEFAULT 'Science / Technical',
  board_or_university TEXT NOT NULL DEFAULT '',
  state_region TEXT NOT NULL DEFAULT '',
  city_type TEXT NOT NULL DEFAULT 'Tier 2 / Town',
  academic_performance TEXT NOT NULL DEFAULT '',
  financial_tier TEXT NOT NULL DEFAULT 'Moderate Budget (Under ₹1L/year)',
  preferred_language TEXT NOT NULL DEFAULT 'English',
  preferred_pathway_focus TEXT NOT NULL DEFAULT 'Open to All Pathways (Degree, Diploma, ITI, Skill-Based)',
  interests TEXT[] NOT NULL DEFAULT '{}',
  existing_skills TEXT[] NOT NULL DEFAULT '{}',
  career_goals TEXT NOT NULL DEFAULT '',
  work_preference TEXT NOT NULL DEFAULT 'Hybrid (Lab / Office + Practical Work)',
  parent_share_code TEXT UNIQUE NOT NULL DEFAULT public.generate_share_code(),
  share_profile_summary BOOLEAN NOT NULL DEFAULT TRUE,
  share_roadmap_with_parent BOOLEAN NOT NULL DEFAULT TRUE,
  share_skill_gaps_with_parent BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2.2 assessments
CREATE TABLE IF NOT EXISTS public.assessments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  assessment_type TEXT NOT NULL CHECK (assessment_type IN ('aptitude', 'interest', 'combined')),
  status TEXT NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed')),
  domain_scores JSONB NOT NULL DEFAULT '{}'::JSONB,
  overall_summary TEXT NOT NULL DEFAULT '',
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2.3 assessment_answers
CREATE TABLE IF NOT EXISTS public.assessment_answers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  assessment_id UUID NOT NULL REFERENCES public.assessments(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  question_id TEXT NOT NULL,
  category TEXT NOT NULL,
  question_text TEXT NOT NULL,
  selected_option_id TEXT NOT NULL,
  selected_option_label TEXT NOT NULL,
  score_value NUMERIC(5,2) NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (assessment_id, question_id)
);

-- 2.4 career_reports
CREATE TABLE IF NOT EXISTS public.career_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  assessment_id UUID REFERENCES public.assessments(id) ON DELETE SET NULL,
  model_used TEXT NOT NULL DEFAULT '',
  executive_summary TEXT NOT NULL DEFAULT '',
  assessment_interpretation TEXT NOT NULL DEFAULT '',
  vocational_suggestions JSONB NOT NULL DEFAULT '[]'::JSONB,
  family_decision_support JSONB NOT NULL DEFAULT '{}'::JSONB,
  disclaimer TEXT NOT NULL DEFAULT 'These AI-generated recommendations are for career guidance and exploration only. They are not final career decisions, guaranteed outcomes, or scientifically validated psychological test results.',
  raw_structured_response JSONB NOT NULL DEFAULT '{}'::JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2.5 career_options
CREATE TABLE IF NOT EXISTS public.career_options (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  report_id UUID NOT NULL REFERENCES public.career_reports(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'General',
  pathway_type TEXT NOT NULL DEFAULT 'Degree / Diploma / Vocational',
  fit_label TEXT NOT NULL DEFAULT 'Strong Match',
  match_score INTEGER CHECK (match_score IS NULL OR (match_score >= 0 AND match_score <= 100)),
  summary TEXT NOT NULL DEFAULT '',
  why_it_matches TEXT NOT NULL DEFAULT '',
  required_skills TEXT[] NOT NULL DEFAULT '{}',
  educational_qualifications TEXT[] NOT NULL DEFAULT '{}',
  alternative_paths TEXT[] NOT NULL DEFAULT '{}',
  vocational_options TEXT[] NOT NULL DEFAULT '{}',
  estimated_duration TEXT NOT NULL DEFAULT '',
  estimated_cost_note TEXT NOT NULL DEFAULT '',
  advantages TEXT[] NOT NULL DEFAULT '{}',
  limitations TEXT[] NOT NULL DEFAULT '{}',
  discussion_points TEXT[] NOT NULL DEFAULT '{}',
  is_selected BOOLEAN NOT NULL DEFAULT FALSE,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2.6 skill_gap_analysis
CREATE TABLE IF NOT EXISTS public.skill_gap_analysis (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  report_id UUID NOT NULL REFERENCES public.career_reports(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  skill_name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Technical',
  gap_status TEXT NOT NULL CHECK (gap_status IN ('existing', 'missing', 'recommended')),
  priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('high', 'medium', 'low')),
  user_progress TEXT NOT NULL DEFAULT 'not_started' CHECK (user_progress IN ('not_started', 'in_progress', 'acquired')),
  reason TEXT NOT NULL DEFAULT '',
  suggested_action TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2.7 learning_roadmaps
CREATE TABLE IF NOT EXISTS public.learning_roadmaps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  report_id UUID NOT NULL REFERENCES public.career_reports(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  target_career TEXT NOT NULL DEFAULT '',
  estimated_total_timeline TEXT NOT NULL DEFAULT '',
  overview TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2.8 roadmap_milestones
CREATE TABLE IF NOT EXISTS public.roadmap_milestones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  roadmap_id UUID NOT NULL REFERENCES public.learning_roadmaps(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  stage TEXT NOT NULL CHECK (stage IN ('beginner', 'intermediate', 'advanced')),
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  estimated_duration TEXT NOT NULL DEFAULT '',
  suggested_projects TEXT[] NOT NULL DEFAULT '{}',
  learning_resources TEXT[] NOT NULL DEFAULT '{}',
  milestone_order INTEGER NOT NULL DEFAULT 0,
  is_completed BOOLEAN NOT NULL DEFAULT FALSE,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2.9 chat_history
CREATE TABLE IF NOT EXISTS public.chat_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  session_id TEXT NOT NULL DEFAULT 'default',
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  model_used TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2.10 parent_student_links
CREATE TABLE IF NOT EXISTS public.parent_student_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  relationship_label TEXT NOT NULL DEFAULT 'Parent / Guardian',
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'revoked')),
  parent_notes JSONB NOT NULL DEFAULT '{}'::JSONB,
  approved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (parent_id, student_id),
  CHECK (parent_id <> student_id)
);

-- ============================================================================
-- 3. INDEXES
-- ============================================================================

CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);
CREATE INDEX IF NOT EXISTS idx_profiles_share_code ON public.profiles(parent_share_code);
CREATE INDEX IF NOT EXISTS idx_assessments_user_type ON public.assessments(user_id, assessment_type, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_assessment_answers_assessment ON public.assessment_answers(assessment_id);
CREATE INDEX IF NOT EXISTS idx_career_reports_user_created ON public.career_reports(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_career_options_report ON public.career_options(report_id, display_order);
CREATE INDEX IF NOT EXISTS idx_career_options_user ON public.career_options(user_id);
CREATE INDEX IF NOT EXISTS idx_skill_gap_report ON public.skill_gap_analysis(report_id);
CREATE INDEX IF NOT EXISTS idx_skill_gap_user ON public.skill_gap_analysis(user_id);
CREATE INDEX IF NOT EXISTS idx_learning_roadmaps_report ON public.learning_roadmaps(report_id);
CREATE INDEX IF NOT EXISTS idx_roadmap_milestones_roadmap ON public.roadmap_milestones(roadmap_id, stage, milestone_order);
CREATE INDEX IF NOT EXISTS idx_chat_history_user_session ON public.chat_history(user_id, session_id, created_at ASC);
CREATE INDEX IF NOT EXISTS idx_parent_student_links_parent ON public.parent_student_links(parent_id, status);
CREATE INDEX IF NOT EXISTS idx_parent_student_links_student ON public.parent_student_links(student_id, status);

-- ============================================================================
-- 4. UPDATED_AT TRIGGERS
-- ============================================================================

DO $$
DECLARE
  tbl TEXT;
BEGIN
  FOREACH tbl IN ARRAY ARRAY[
    'profiles',
    'assessments',
    'assessment_answers',
    'career_reports',
    'career_options',
    'skill_gap_analysis',
    'learning_roadmaps',
    'roadmap_milestones',
    'chat_history',
    'parent_student_links'
  ]
  LOOP
    EXECUTE format('DROP TRIGGER IF EXISTS set_%I_updated_at ON public.%I;', tbl, tbl);
    EXECUTE format(
      'CREATE TRIGGER set_%I_updated_at BEFORE UPDATE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();',
      tbl,
      tbl
    );
  END LOOP;
END;
$$;

-- ============================================================================
-- 5. SECURITY DEFINER HELPERS (Avoid RLS Infinite Recursion)
-- ============================================================================

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
$$;

CREATE OR REPLACE FUNCTION public.is_approved_parent_of(target_student_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.parent_student_links
    WHERE parent_id = auth.uid()
      AND student_id = target_student_id
      AND status = 'approved'
  );
$$;

CREATE OR REPLACE FUNCTION public.current_user_role()
RETURNS TEXT
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role FROM public.profiles WHERE id = (SELECT auth.uid()) LIMIT 1;
$$;

REVOKE EXECUTE ON FUNCTION public.is_admin() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.is_approved_parent_of(UUID) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.current_user_role() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_approved_parent_of(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.current_user_role() TO authenticated;

-- Auto-create profile when a new auth user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  requested_role TEXT;
BEGIN
  requested_role := COALESCE(NEW.raw_user_meta_data->>'role', 'student');
  -- Prevent self-escalation to admin during signup
  IF requested_role NOT IN ('student', 'parent') THEN
    requested_role := 'student';
  END IF;

  INSERT INTO public.profiles (id, full_name, email, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    NEW.email,
    requested_role
  )
  ON CONFLICT (id) DO NOTHING;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;

-- Consent-based RPC: Parent requests access using student's share code
CREATE OR REPLACE FUNCTION public.request_parent_link(
  target_share_code TEXT,
  relation_label TEXT DEFAULT 'Parent / Guardian'
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  found_student public.profiles%ROWTYPE;
  caller_id UUID := auth.uid();
BEGIN
  IF caller_id IS NULL THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'You must be signed in to request access.');
  END IF;

  SELECT * INTO found_student
  FROM public.profiles
  WHERE UPPER(parent_share_code) = UPPER(TRIM(target_share_code))
    AND role = 'student'
  LIMIT 1;

  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'No student profile matched that share code.');
  END IF;

  IF found_student.id = caller_id THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'You cannot link your own student profile as a parent.');
  END IF;

  INSERT INTO public.parent_student_links (parent_id, student_id, relationship_label, status)
  VALUES (caller_id, found_student.id, COALESCE(NULLIF(TRIM(relation_label), ''), 'Parent / Guardian'), 'pending')
  ON CONFLICT (parent_id, student_id) DO UPDATE
    SET relationship_label = EXCLUDED.relationship_label,
        status = CASE WHEN public.parent_student_links.status = 'approved' THEN 'approved' ELSE 'pending' END,
        updated_at = NOW();

  RETURN jsonb_build_object(
    'ok', TRUE,
    'student_name', found_student.full_name,
    'message', 'Access request sent! Waiting for student approval.'
  );
END;
$$;

REVOKE EXECUTE ON FUNCTION public.request_parent_link(TEXT, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.request_parent_link(TEXT, TEXT) TO authenticated;

-- Admin aggregate helper (does not expose private emails/chat content)
CREATE OR REPLACE FUNCTION public.get_admin_platform_stats()
RETURNS JSONB
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  total_students BIGINT;
  total_parents BIGINT;
  completed_assessments BIGINT;
  total_reports BIGINT;
  category_counts JSONB;
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Unauthorized: admin access required';
  END IF;

  SELECT COUNT(*) INTO total_students FROM public.profiles WHERE role = 'student';
  SELECT COUNT(*) INTO total_parents FROM public.profiles WHERE role = 'parent';
  SELECT COUNT(*) INTO completed_assessments FROM public.assessments WHERE status = 'completed';
  SELECT COUNT(*) INTO total_reports FROM public.career_reports;

  SELECT COALESCE(jsonb_agg(row_to_json(t)), '[]'::JSONB)
  INTO category_counts
  FROM (
    SELECT category, COUNT(*)::INT AS count
    FROM public.career_options
    GROUP BY category
    ORDER BY count DESC
    LIMIT 8
  ) t;

  RETURN jsonb_build_object(
    'total_students', total_students,
    'total_parents', total_parents,
    'completed_assessments', completed_assessments,
    'total_reports', total_reports,
    'top_categories', category_counts
  );
END;
$$;

REVOKE EXECUTE ON FUNCTION public.get_admin_platform_stats() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_admin_platform_stats() TO authenticated;

-- ============================================================================
-- 6. ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessment_answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.career_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.career_options ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skill_gap_analysis ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_roadmaps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.roadmap_milestones ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.parent_student_links ENABLE ROW LEVEL SECURITY;

-- profiles
CREATE POLICY "profiles_select_own" ON public.profiles
  FOR SELECT TO authenticated
  USING ((SELECT auth.uid()) = id OR public.is_approved_parent_of(id) OR public.is_admin());

CREATE POLICY "profiles_insert_own" ON public.profiles
  FOR INSERT TO authenticated
  WITH CHECK ((SELECT auth.uid()) = id AND role IN ('student', 'parent'));

CREATE POLICY "profiles_update_own" ON public.profiles
  FOR UPDATE TO authenticated
  USING ((SELECT auth.uid()) = id)
  WITH CHECK ((SELECT auth.uid()) = id AND role = public.current_user_role());

-- assessments
CREATE POLICY "assessments_select" ON public.assessments
  FOR SELECT USING (auth.uid() = user_id OR public.is_approved_parent_of(user_id) OR public.is_admin());

CREATE POLICY "assessments_insert_own" ON public.assessments
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "assessments_update_own" ON public.assessments
  FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "assessments_delete_own" ON public.assessments
  FOR DELETE USING (auth.uid() = user_id);

-- assessment_answers (private to student & admin; parents view summary only)
CREATE POLICY "assessment_answers_own" ON public.assessment_answers
  FOR ALL USING (auth.uid() = user_id OR public.is_admin())
  WITH CHECK (auth.uid() = user_id);

-- career_reports
CREATE POLICY "career_reports_select" ON public.career_reports
  FOR SELECT USING (auth.uid() = user_id OR public.is_approved_parent_of(user_id) OR public.is_admin());

CREATE POLICY "career_reports_insert_own" ON public.career_reports
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "career_reports_delete_own" ON public.career_reports
  FOR DELETE USING (auth.uid() = user_id);

-- career_options
CREATE POLICY "career_options_select" ON public.career_options
  FOR SELECT USING (auth.uid() = user_id OR public.is_approved_parent_of(user_id) OR public.is_admin());

CREATE POLICY "career_options_update_own" ON public.career_options
  FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "career_options_insert_own" ON public.career_options
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- skill_gap_analysis
CREATE POLICY "skill_gap_select" ON public.skill_gap_analysis
  FOR SELECT USING (auth.uid() = user_id OR public.is_approved_parent_of(user_id) OR public.is_admin());

CREATE POLICY "skill_gap_update_own" ON public.skill_gap_analysis
  FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "skill_gap_insert_own" ON public.skill_gap_analysis
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- learning_roadmaps
CREATE POLICY "learning_roadmaps_select" ON public.learning_roadmaps
  FOR SELECT USING (auth.uid() = user_id OR public.is_approved_parent_of(user_id) OR public.is_admin());

CREATE POLICY "learning_roadmaps_insert_own" ON public.learning_roadmaps
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- roadmap_milestones
CREATE POLICY "roadmap_milestones_select" ON public.roadmap_milestones
  FOR SELECT USING (auth.uid() = user_id OR public.is_approved_parent_of(user_id) OR public.is_admin());

CREATE POLICY "roadmap_milestones_update_own" ON public.roadmap_milestones
  FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "roadmap_milestones_insert_own" ON public.roadmap_milestones
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- chat_history (STRICTLY PRIVATE to the student — never exposed to parents)
CREATE POLICY "chat_history_own" ON public.chat_history
  FOR ALL USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- parent_student_links
CREATE POLICY "links_select_participants" ON public.parent_student_links
  FOR SELECT USING (auth.uid() = parent_id OR auth.uid() = student_id OR public.is_admin());

CREATE POLICY "links_insert_parent" ON public.parent_student_links
  FOR INSERT WITH CHECK (auth.uid() = parent_id AND status = 'pending');

CREATE POLICY "links_update_student_or_parent" ON public.parent_student_links
  FOR UPDATE USING (auth.uid() = student_id OR auth.uid() = parent_id)
  WITH CHECK (
    (auth.uid() = student_id)
    OR (auth.uid() = parent_id AND status IN ('pending', 'revoked'))
  );

CREATE POLICY "links_delete_participants" ON public.parent_student_links
  FOR DELETE USING (auth.uid() = student_id OR auth.uid() = parent_id);

-- Explicit Data API table permissions (RLS still enforces row-level ownership)
GRANT USAGE ON SCHEMA public TO authenticated;
REVOKE ALL ON TABLE
  public.profiles,
  public.assessments,
  public.assessment_answers,
  public.career_reports,
  public.career_options,
  public.skill_gap_analysis,
  public.learning_roadmaps,
  public.roadmap_milestones,
  public.chat_history,
  public.parent_student_links
FROM anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE
  public.profiles,
  public.assessments,
  public.assessment_answers,
  public.career_reports,
  public.career_options,
  public.skill_gap_analysis,
  public.learning_roadmaps,
  public.roadmap_milestones,
  public.chat_history,
  public.parent_student_links
TO authenticated;
