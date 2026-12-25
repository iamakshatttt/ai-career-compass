export type UserRole = 'student' | 'parent' | 'admin';

export interface Profile {
  id: string;
  full_name: string;
  email: string | null;
  role: UserRole;
  age: number | null;
  education_level: string;
  stream: string;
  board_or_university: string;
  state_region: string;
  city_type: string;
  academic_performance: string;
  financial_tier: string;
  preferred_language: string;
  preferred_pathway_focus: string;
  interests: string[];
  existing_skills: string[];
  career_goals: string;
  work_preference: string;
  parent_share_code: string;
  share_profile_summary: boolean;
  share_roadmap_with_parent: boolean;
  share_skill_gaps_with_parent: boolean;
  created_at: string;
  updated_at: string;
}

export type AssessmentType = 'aptitude' | 'interest';

export interface AssessmentQuestionOption {
  id: string;
  label: string;
  score: number;
  helper?: string;
}

export interface AssessmentQuestion {
  id: string;
  assessmentType: AssessmentType;
  category: string;
  prompt: string;
  scenario?: string;
  options: AssessmentQuestionOption[];
}

export interface AssessmentRecord {
  id: string;
  user_id: string;
  assessment_type: AssessmentType | 'combined';
  status: 'in_progress' | 'completed';
  domain_scores: Record<string, number>;
  overall_summary: string;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface VocationalSuggestion {
  pathway_name: string;
  pathway_type: string;
  body_or_framework: string;
  how_it_helps: string;
  mobility_note: string;
}

export interface FamilyDecisionSupport {
  summary: string;
  cost_awareness_note: string;
  key_discussion_points: string[];
  parent_guidance_tips: string[];
}

export interface CareerReport {
  id: string;
  user_id: string;
  assessment_id: string | null;
  model_used: string;
  executive_summary: string;
  assessment_interpretation: string;
  vocational_suggestions: VocationalSuggestion[];
  family_decision_support: FamilyDecisionSupport;
  disclaimer: string;
  created_at: string;
  updated_at: string;
}

export interface CareerOption {
  id: string;
  report_id: string;
  user_id: string;
  title: string;
  category: string;
  pathway_type: string;
  fit_label: string;
  match_score: number | null;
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
  is_selected: boolean;
  display_order: number;
  created_at: string;
}

export interface SkillGapItem {
  id: string;
  report_id: string;
  user_id: string;
  skill_name: string;
  category: string;
  gap_status: 'existing' | 'missing' | 'recommended';
  priority: 'high' | 'medium' | 'low';
  user_progress: 'not_started' | 'in_progress' | 'acquired';
  reason: string;
  suggested_action: string;
  created_at: string;
}

export interface LearningRoadmap {
  id: string;
  report_id: string;
  user_id: string;
  title: string;
  target_career: string;
  estimated_total_timeline: string;
  overview: string;
  created_at: string;
}

export interface RoadmapMilestone {
  id: string;
  roadmap_id: string;
  user_id: string;
  stage: 'beginner' | 'intermediate' | 'advanced';
  title: string;
  description: string;
  estimated_duration: string;
  suggested_projects: string[];
  learning_resources: string[];
  milestone_order: number;
  is_completed: boolean;
  completed_at: string | null;
}

export interface ChatMessage {
  id: string;
  user_id: string;
  session_id: string;
  role: 'user' | 'assistant';
  content: string;
  model_used: string;
  created_at: string;
}

export interface ParentStudentLink {
  id: string;
  parent_id: string;
  student_id: string;
  relationship_label: string;
  status: 'pending' | 'approved' | 'revoked';
  parent_notes: Record<string, unknown>;
  approved_at: string | null;
  created_at: string;
  student?: Pick<
    Profile,
    | 'id'
    | 'full_name'
    | 'education_level'
    | 'stream'
    | 'financial_tier'
    | 'career_goals'
    | 'share_profile_summary'
    | 'share_roadmap_with_parent'
    | 'share_skill_gaps_with_parent'
  >;
  parent?: Pick<Profile, 'id' | 'full_name' | 'email'>;
}

export interface AdminStats {
  total_students: number;
  total_parents: number;
  completed_assessments: number;
  total_reports: number;
  top_categories: Array<{ category: string; count: number }>;
}

export interface OfficialPathwayReference {
  id: string;
  title: string;
  pathwayType: 'Traditional Degree' | 'Polytechnic Diploma' | 'ITI (CTS)' | 'Apprenticeship (NAPS)' | 'Skill Certification';
  governingBody: string;
  officialPortalLabel: string;
  officialPortalUrl: string;
  entryRequirement: string;
  typicalDuration: string;
  handsOnRatio: number; // 0-100 visual indicator (illustrative balance)
  costGuidance: string;
  mobilityPath: string;
  bestFor: string;
  keySkills: string[];
  strengths: string[];
  considerations: string[];
  familyDiscussionQuestions: string[];
}
