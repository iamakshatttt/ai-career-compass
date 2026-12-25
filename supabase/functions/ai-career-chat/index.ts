// Supabase Edge Function: ai-career-chat
// Real Gemini-powered conversational career counsellor with DB-persisted history.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.4';
import { corsHeaders, jsonResponse } from '../_shared/cors.ts';
import { callGemini, type GeminiMessage } from '../_shared/gemini.ts';

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return jsonResponse({ error: 'Please sign in to chat with the AI Career Counsellor.' }, 401);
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

    const body = await req.json().catch(() => ({}));
    const message = typeof body?.message === 'string' ? body.message.trim() : '';
    const sessionId = typeof body?.session_id === 'string' && body.session_id.trim() ? body.session_id.trim() : 'default';

    if (!message || message.length > 2000) {
      return jsonResponse({ error: 'Please enter a question between 1 and 2000 characters.' }, 400);
    }

    // Load student profile & latest career report summary for personalization
    const [{ data: profile }, { data: latestReport }, { data: history }] = await Promise.all([
      supabase
        .from('profiles')
        .select('full_name, education_level, stream, financial_tier, interests, existing_skills, career_goals')
        .eq('id', user.id)
        .maybeSingle(),
      supabase
        .from('career_reports')
        .select('executive_summary')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle(),
      supabase
        .from('chat_history')
        .select('role, content')
        .eq('user_id', user.id)
        .eq('session_id', sessionId)
        .order('created_at', { ascending: true })
        .limit(16),
    ]);

    const contextSummary = profile
      ? `Student Context: Name=${profile.full_name || 'Student'}, Education=${profile.education_level}, Stream=${profile.stream}, Budget=${profile.financial_tier}, Skills=${(profile.existing_skills || []).join(', ') || 'Beginner'}, Interests=${(profile.interests || []).join(', ') || 'Exploring'}, Goals=${profile.career_goals || 'Undecided'}. ${latestReport?.executive_summary ? `Latest Report Summary: ${latestReport.executive_summary}` : ''}`
      : 'Student is signed in and exploring career options in India.';

    const systemInstruction = `You are AI Career Compass, a supportive, honest, beginner-friendly career mentor for Indian students and families exploring academic, diploma, ITI, vocational, and skill-based pathways.

${contextSummary}

Guidelines:
- Explain concepts simply with clear structure (short paragraphs and bullet points).
- Compare B.Tech, Polytechnic Diploma, ITI (DGT/NCVET), NAPS apprenticeships, and Skill India Digital Hub certifications respectfully — emphasizing multiple routes can lead to fulfilling careers.
- Never invent specific government scheme names, guaranteed salaries, cutoff scores, or placement guarantees. When exact fees/dates matter, advise checking the official portal (e.g., Skill India Digital Hub, NCVET, DGT, AICTE, SWAYAM, NPTEL).
- Remind students when appropriate that your guidance supports reflection and family discussion, not final decisions.
- Keep responses concise, encouraging, and practical (roughly 120–320 words unless asked for more detail).`;

    const contents: GeminiMessage[] = [
      ...(history ?? []).map((h) => ({
        role: (h.role === 'assistant' ? 'model' : 'user') as 'user' | 'model',
        parts: [{ text: h.content }],
      })),
      { role: 'user', parts: [{ text: message }] },
    ];

    const { text: reply, modelUsed } = await callGemini({
      systemInstruction,
      contents,
      temperature: 0.55,
    });

    // Save both turns to chat_history
    const { data: savedRows, error: saveErr } = await supabase
      .from('chat_history')
      .insert([
        { user_id: user.id, session_id: sessionId, role: 'user', content: message, model_used: '' },
        { user_id: user.id, session_id: sessionId, role: 'assistant', content: reply, model_used: modelUsed },
      ])
      .select();

    if (saveErr) {
      throw new Error(`Could not save chat history: ${saveErr.message}`);
    }

    return jsonResponse({
      reply,
      model_used: modelUsed,
      messages: savedRows ?? [],
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unexpected server error.';
    return jsonResponse({ error: message }, 500);
  }
});
