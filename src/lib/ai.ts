import { z } from 'zod';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import type { CareerOption, CareerReport, ChatMessage, LearningRoadmap, RoadmapMilestone, SkillGapItem } from '@/types';

const careerReportResponseSchema = z.object({
  report: z.any(),
  career_options: z.array(z.any()).min(1),
  skill_gaps: z.array(z.any()).default([]),
  roadmap: z.any().nullable().optional(),
  milestones: z.array(z.any()).default([]),
  model_used: z.string().optional(),
});

export interface GeneratedBundle {
  report: CareerReport;
  careerOptions: CareerOption[];
  skillGaps: SkillGapItem[];
  roadmap: LearningRoadmap | null;
  milestones: RoadmapMilestone[];
  modelUsed: string;
}

function normalizeEdgeError(err: unknown, fallback: string): string {
  if (!err) return fallback;
  if (typeof err === 'string') return err;
  if (err instanceof Error) {
    if (err.message.includes('Failed to send a request to the Edge Function')) {
      return 'Could not reach the Supabase Edge Function. Make sure you deployed the functions (`generate-career-report` and `ai-career-chat`) and set `GEMINI_API_KEY` in Supabase secrets.';
    }
    return err.message;
  }
  return fallback;
}

export async function generateCareerReportWithAI(assessmentId?: string): Promise<GeneratedBundle> {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error(
      'Supabase is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file (see ENV_SETUP.md) to run real Gemini AI analysis.'
    );
  }

  const { data, error } = await supabase.functions.invoke('generate-career-report', {
    body: { assessment_id: assessmentId ?? null },
  });

  if (error) {
    // Attempt to read JSON error payload from Edge Function response
    const maybeContext = (error as { context?: Response }).context;
    if (maybeContext && typeof maybeContext.json === 'function') {
      try {
        const body = await maybeContext.json();
        if (body?.error) throw new Error(String(body.error));
      } catch (inner) {
        if (inner instanceof Error && !inner.message.includes('JSON')) {
          throw inner;
        }
      }
    }
    throw new Error(normalizeEdgeError(error, 'Failed to generate AI career report.'));
  }

  if (data?.error) {
    throw new Error(String(data.error));
  }

  const parsed = careerReportResponseSchema.safeParse(data);
  if (!parsed.success) {
    throw new Error('The AI service returned an unexpected format. Please try regenerating your report.');
  }

  return {
    report: parsed.data.report as CareerReport,
    careerOptions: parsed.data.career_options as CareerOption[],
    skillGaps: parsed.data.skill_gaps as SkillGapItem[],
    roadmap: (parsed.data.roadmap ?? null) as LearningRoadmap | null,
    milestones: parsed.data.milestones as RoadmapMilestone[],
    modelUsed: parsed.data.model_used ?? parsed.data.report?.model_used ?? 'Gemini API',
  };
}

export async function sendCareerChatMessage(
  message: string,
  sessionId = 'default'
): Promise<{ reply: string; modelUsed: string; messages: ChatMessage[] }> {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error(
      'Supabase and Gemini Edge Functions are not connected yet. Configure your .env and Supabase secrets (see ENV_SETUP.md) to chat with the live AI Career Counsellor.'
    );
  }

  const { data, error } = await supabase.functions.invoke('ai-career-chat', {
    body: { message, session_id: sessionId },
  });

  if (error) {
    const maybeContext = (error as { context?: Response }).context;
    if (maybeContext && typeof maybeContext.json === 'function') {
      try {
        const body = await maybeContext.json();
        if (body?.error) throw new Error(String(body.error));
      } catch (inner) {
        if (inner instanceof Error && !inner.message.includes('JSON')) {
          throw inner;
        }
      }
    }
    throw new Error(normalizeEdgeError(error, 'Could not get a response from AI Career Counsellor.'));
  }

  if (data?.error) {
    throw new Error(String(data.error));
  }

  if (typeof data?.reply !== 'string' || !data.reply.trim()) {
    throw new Error('AI Career Counsellor returned an empty reply. Please try again.');
  }

  return {
    reply: data.reply,
    modelUsed: data.model_used ?? 'Gemini API',
    messages: (Array.isArray(data.messages) ? data.messages : []) as ChatMessage[],
  };
}
