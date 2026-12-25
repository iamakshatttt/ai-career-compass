import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';
import {
  buildAssessmentSummary,
  calculateDomainScores,
  type StoredAnswer,
} from '@/data/assessmentQuestions';
import type {
  AssessmentRecord,
  AssessmentType,
  CareerOption,
  CareerReport,
  ChatMessage,
  LearningRoadmap,
  RoadmapMilestone,
  SkillGapItem,
} from '@/types';
import { generateCareerReportWithAI, sendCareerChatMessage } from '@/lib/ai';

const DRAFT_KEY_PREFIX = 'career_compass_draft_v1_';

interface CareerDataContextValue {
  aptitudeAssessment: AssessmentRecord | null;
  interestAssessment: AssessmentRecord | null;
  latestReport: CareerReport | null;
  careerOptions: CareerOption[];
  skillGaps: SkillGapItem[];
  roadmap: LearningRoadmap | null;
  milestones: RoadmapMilestone[];
  chatMessages: ChatMessage[];
  loadingData: boolean;
  generatingAI: boolean;
  aiError: string | null;
  clearAiError: () => void;
  refreshAllData: () => Promise<void>;
  saveDraftAnswers: (type: AssessmentType, answers: Record<string, StoredAnswer>) => void;
  loadDraftAnswers: (type: AssessmentType) => Record<string, StoredAnswer>;
  submitAssessment: (
    type: AssessmentType,
    answers: Record<string, StoredAnswer>
  ) => Promise<{ error: string | null; savedToCloud: boolean }>;
  generateReport: () => Promise<{ ok: boolean; error: string | null }>;
  toggleCareerSelection: (optionId: string, selected: boolean) => Promise<void>;
  updateSkillProgress: (
    skillId: string,
    progress: SkillGapItem['user_progress']
  ) => Promise<void>;
  toggleMilestoneComplete: (milestoneId: string, completed: boolean) => Promise<void>;
  sendChat: (text: string) => Promise<{ ok: boolean; error: string | null }>;
  clearChatHistory: () => Promise<void>;
}

const CareerDataContext = createContext<CareerDataContextValue | null>(null);

export function CareerDataProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [aptitudeAssessment, setAptitudeAssessment] = useState<AssessmentRecord | null>(null);
  const [interestAssessment, setInterestAssessment] = useState<AssessmentRecord | null>(null);
  const [latestReport, setLatestReport] = useState<CareerReport | null>(null);
  const [careerOptions, setCareerOptions] = useState<CareerOption[]>([]);
  const [skillGaps, setSkillGaps] = useState<SkillGapItem[]>([]);
  const [roadmap, setRoadmap] = useState<LearningRoadmap | null>(null);
  const [milestones, setMilestones] = useState<RoadmapMilestone[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [generatingAI, setGeneratingAI] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const loadDraftAnswers = useCallback((type: AssessmentType): Record<string, StoredAnswer> => {
    try {
      const raw = localStorage.getItem(`${DRAFT_KEY_PREFIX}${type}`);
      if (!raw) return {};
      return JSON.parse(raw) as Record<string, StoredAnswer>;
    } catch {
      return {};
    }
  }, []);

  const saveDraftAnswers = useCallback((type: AssessmentType, answers: Record<string, StoredAnswer>) => {
    try {
      localStorage.setItem(`${DRAFT_KEY_PREFIX}${type}`, JSON.stringify(answers));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, []);

  const refreshAllData = useCallback(async () => {
    if (!user || !supabase || !isSupabaseConfigured) {
      // Hydrate local assessment summary only (never fake AI data)
      const localApt = loadDraftAnswers('aptitude');
      const localInt = loadDraftAnswers('interest');
      if (Object.keys(localApt).length >= 12) {
        const scores = calculateDomainScores(localApt);
        setAptitudeAssessment({
          id: 'local-aptitude',
          user_id: 'local',
          assessment_type: 'aptitude',
          status: 'completed',
          domain_scores: scores,
          overall_summary: buildAssessmentSummary('aptitude', scores),
          completed_at: new Date().toISOString(),
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });
      }
      if (Object.keys(localInt).length >= 12) {
        const scores = calculateDomainScores(localInt);
        setInterestAssessment({
          id: 'local-interest',
          user_id: 'local',
          assessment_type: 'interest',
          status: 'completed',
          domain_scores: scores,
          overall_summary: buildAssessmentSummary('interest', scores),
          completed_at: new Date().toISOString(),
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });
      }
      setLatestReport(null);
      setCareerOptions([]);
      setSkillGaps([]);
      setRoadmap(null);
      setMilestones([]);
      setChatMessages([]);
      return;
    }

    setLoadingData(true);
    try {
      const [{ data: assessments }, { data: reports }, { data: chats }] = await Promise.all([
        supabase
          .from('assessments')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(20),
        supabase
          .from('career_reports')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(1),
        supabase
          .from('chat_history')
          .select('*')
          .eq('user_id', user.id)
          .eq('session_id', 'default')
          .order('created_at', { ascending: true })
          .limit(60),
      ]);

      const apt = (assessments ?? []).find((a) => a.assessment_type === 'aptitude' && a.status === 'completed');
      const intr = (assessments ?? []).find((a) => a.assessment_type === 'interest' && a.status === 'completed');
      setAptitudeAssessment((apt as AssessmentRecord) ?? null);
      setInterestAssessment((intr as AssessmentRecord) ?? null);
      setChatMessages((chats as ChatMessage[]) ?? []);

      const report = (reports?.[0] as CareerReport | undefined) ?? null;
      setLatestReport(report);

      if (report) {
        const [{ data: opts }, { data: skills }, { data: rms }] = await Promise.all([
          supabase
            .from('career_options')
            .select('*')
            .eq('report_id', report.id)
            .order('display_order', { ascending: true }),
          supabase.from('skill_gap_analysis').select('*').eq('report_id', report.id),
          supabase.from('learning_roadmaps').select('*').eq('report_id', report.id).limit(1),
        ]);
        setCareerOptions((opts as CareerOption[]) ?? []);
        setSkillGaps((skills as SkillGapItem[]) ?? []);
        const rm = (rms?.[0] as LearningRoadmap | undefined) ?? null;
        setRoadmap(rm);
        if (rm) {
          const { data: ms } = await supabase
            .from('roadmap_milestones')
            .select('*')
            .eq('roadmap_id', rm.id)
            .order('milestone_order', { ascending: true });
          setMilestones((ms as RoadmapMilestone[]) ?? []);
        } else {
          setMilestones([]);
        }
      } else {
        setCareerOptions([]);
        setSkillGaps([]);
        setRoadmap(null);
        setMilestones([]);
      }
    } finally {
      setLoadingData(false);
    }
  }, [loadDraftAnswers, user]);

  useEffect(() => {
    refreshAllData();
  }, [refreshAllData]);

  const submitAssessment = async (type: AssessmentType, answers: Record<string, StoredAnswer>) => {
    saveDraftAnswers(type, answers);
    const domainScores = calculateDomainScores(answers);
    const overallSummary = buildAssessmentSummary(type, domainScores);
    const now = new Date().toISOString();

    if (!user || !supabase || !isSupabaseConfigured) {
      const localRecord: AssessmentRecord = {
        id: `local-${type}`,
        user_id: 'local',
        assessment_type: type,
        status: 'completed',
        domain_scores: domainScores,
        overall_summary: overallSummary,
        completed_at: now,
        created_at: now,
        updated_at: now,
      };
      if (type === 'aptitude') setAptitudeAssessment(localRecord);
      else setInterestAssessment(localRecord);
      return { error: null, savedToCloud: false };
    }

    const { data: assessmentRow, error: aErr } = await supabase
      .from('assessments')
      .insert({
        user_id: user.id,
        assessment_type: type,
        status: 'completed',
        domain_scores: domainScores,
        overall_summary: overallSummary,
        completed_at: now,
      })
      .select()
      .single();

    if (aErr || !assessmentRow) {
      return { error: aErr?.message ?? 'Could not save assessment.', savedToCloud: false };
    }

    const answerRows = Object.values(answers).map((ans) => ({
      assessment_id: assessmentRow.id,
      user_id: user.id,
      question_id: ans.questionId,
      category: ans.category,
      question_text: ans.questionText,
      selected_option_id: ans.optionId,
      selected_option_label: ans.optionLabel,
      score_value: ans.score,
    }));

    const { error: ansErr } = await supabase.from('assessment_answers').insert(answerRows);
    if (ansErr) {
      return { error: ansErr.message, savedToCloud: false };
    }

    if (type === 'aptitude') setAptitudeAssessment(assessmentRow as AssessmentRecord);
    else setInterestAssessment(assessmentRow as AssessmentRecord);
    return { error: null, savedToCloud: true };
  };

  const generateReport = async () => {
    setGeneratingAI(true);
    setAiError(null);
    try {
      const bundle = await generateCareerReportWithAI(
        aptitudeAssessment?.id && !aptitudeAssessment.id.startsWith('local-')
          ? aptitudeAssessment.id
          : undefined
      );
      setLatestReport(bundle.report);
      setCareerOptions(bundle.careerOptions);
      setSkillGaps(bundle.skillGaps);
      setRoadmap(bundle.roadmap);
      setMilestones(bundle.milestones);
      return { ok: true, error: null };
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to generate AI career report.';
      setAiError(message);
      return { ok: false, error: message };
    } finally {
      setGeneratingAI(false);
    }
  };

  const toggleCareerSelection = async (optionId: string, selected: boolean) => {
    setCareerOptions((prev) =>
      prev.map((opt) => (opt.id === optionId ? { ...opt, is_selected: selected } : opt))
    );
    if (supabase && user) {
      await supabase.from('career_options').update({ is_selected: selected }).eq('id', optionId);
    }
  };

  const updateSkillProgress = async (skillId: string, progress: SkillGapItem['user_progress']) => {
    setSkillGaps((prev) =>
      prev.map((s) => (s.id === skillId ? { ...s, user_progress: progress } : s))
    );
    if (supabase && user) {
      await supabase.from('skill_gap_analysis').update({ user_progress: progress }).eq('id', skillId);
    }
  };

  const toggleMilestoneComplete = async (milestoneId: string, completed: boolean) => {
    const completedAt = completed ? new Date().toISOString() : null;
    setMilestones((prev) =>
      prev.map((m) => (m.id === milestoneId ? { ...m, is_completed: completed, completed_at: completedAt } : m))
    );
    if (supabase && user) {
      await supabase
        .from('roadmap_milestones')
        .update({ is_completed: completed, completed_at: completedAt })
        .eq('id', milestoneId);
    }
  };

  const sendChat = async (text: string) => {
    setAiError(null);
    try {
      const result = await sendCareerChatMessage(text, 'default');
      if (result.messages.length > 0) {
        setChatMessages((prev) => [...prev, ...result.messages]);
      }
      return { ok: true, error: null };
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to send message.';
      setAiError(message);
      return { ok: false, error: message };
    }
  };

  const clearChatHistory = async () => {
    if (supabase && user) {
      await supabase.from('chat_history').delete().eq('user_id', user.id).eq('session_id', 'default');
    }
    setChatMessages([]);
  };

  return (
    <CareerDataContext.Provider
      value={{
        aptitudeAssessment,
        interestAssessment,
        latestReport,
        careerOptions,
        skillGaps,
        roadmap,
        milestones,
        chatMessages,
        loadingData,
        generatingAI,
        aiError,
        clearAiError: () => setAiError(null),
        refreshAllData,
        saveDraftAnswers,
        loadDraftAnswers,
        submitAssessment,
        generateReport,
        toggleCareerSelection,
        updateSkillProgress,
        toggleMilestoneComplete,
        sendChat,
        clearChatHistory,
      }}
    >
      {children}
    </CareerDataContext.Provider>
  );
}

export function useCareerData() {
  const ctx = useContext(CareerDataContext);
  if (!ctx) throw new Error('useCareerData must be used inside <CareerDataProvider>');
  return ctx;
}
