// Secure server-side Google Gemini REST API helper for Supabase Edge Functions.
// Reads GEMINI_API_KEY and optional GEMINI_MODEL strictly from server-side secrets.

export interface GeminiMessage {
  role: 'user' | 'model';
  parts: Array<{ text: string }>;
}

export interface GeminiCallOptions {
  systemInstruction: string;
  contents: GeminiMessage[];
  temperature?: number;
  responseMimeType?: 'text/plain' | 'application/json';
}

export async function callGemini(options: GeminiCallOptions): Promise<{ text: string; modelUsed: string }> {
  const apiKey = Deno.env.get('GEMINI_API_KEY');
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY is not configured in Supabase Edge Function secrets. Run: supabase secrets set GEMINI_API_KEY=your_key'
    );
  }

  // Uses the current supported Gemini model; override anytime with GEMINI_MODEL secret.
  const model = Deno.env.get('GEMINI_MODEL')?.trim() || 'gemini-3.5-flash-lite';
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;

  const body: Record<string, unknown> = {
    system_instruction: {
      parts: [{ text: options.systemInstruction }],
    },
    contents: options.contents,
    generationConfig: {
      temperature: options.temperature ?? 0.5,
      ...(options.responseMimeType ? { responseMimeType: options.responseMimeType } : {}),
    },
  };

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => 'Unknown upstream error');
    if (response.status === 401 || response.status === 403) {
      throw new Error('Gemini API key was rejected or lacks permission. Please verify GEMINI_API_KEY in Supabase secrets.');
    }
    if (response.status === 429) {
      throw new Error('Gemini API rate limit reached. Please wait a moment and try again.');
    }
    throw new Error(`Gemini API request failed (${response.status}): ${errorText.slice(0, 300)}`);
  }

  const data = await response.json();
  const candidateText = data?.candidates?.[0]?.content?.parts
    ?.map((part: { text?: string }) => part.text ?? '')
    .join('')
    .trim();

  if (!candidateText) {
    const blockReason = data?.promptFeedback?.blockReason;
    throw new Error(
      blockReason
        ? `Gemini could not complete the request (${blockReason}). Please rephrase and try again.`
        : 'Gemini returned an empty response. Please try again.'
    );
  }

  return { text: candidateText, modelUsed: model };
}
