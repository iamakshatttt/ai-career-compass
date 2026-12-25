// Secure server-side Google Gemini REST API helper for Supabase Edge Functions.
// Reads GEMINI_API_KEY and optional GEMINI_MODEL strictly from server-side secrets.
// Includes automatic retry + live Gemini model fallback on temporary 503/429 spikes.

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

const DEFAULT_FALLBACK_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-3.8-flash',
  'gemini-3-flash-preview',
];

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function callGemini(options: GeminiCallOptions): Promise<{ text: string; modelUsed: string }> {
  const apiKey = Deno.env.get('GEMINI_API_KEY');
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY is not configured in Supabase Edge Function secrets yet.'
    );
  }

  const configured = Deno.env.get('GEMINI_MODEL')?.trim();
  const candidates = configured
    ? [configured, ...DEFAULT_FALLBACK_MODELS.filter((m) => m !== configured)]
    : DEFAULT_FALLBACK_MODELS;

  const body = JSON.stringify({
    system_instruction: {
      parts: [{ text: options.systemInstruction }],
    },
    contents: options.contents,
    generationConfig: {
      temperature: options.temperature ?? 0.5,
      ...(options.responseMimeType ? { responseMimeType: options.responseMimeType } : {}),
    },
  });

  let lastStatus = 0;
  let lastErrorSnippet = '';

  for (let i = 0; i < candidates.length; i++) {
    const model = candidates[i];
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;

    // Up to 2 attempts per model on transient 503/500/429 spikes
    for (let attempt = 1; attempt <= 2; attempt++) {
      let response: Response;
      try {
        response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': apiKey,
          },
          body,
        });
      } catch (networkErr) {
        lastErrorSnippet = networkErr instanceof Error ? networkErr.message : 'Network error';
        if (attempt === 1) {
          await sleep(600);
          continue;
        }
        break; // try next fallback model
      }

      if (response.ok) {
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

      lastStatus = response.status;
      lastErrorSnippet = (await response.text().catch(() => 'Unknown upstream error')).slice(0, 220);

      // Permanent auth errors: fail immediately without retrying
      if (response.status === 401 || response.status === 403) {
        throw new Error(
          'Gemini API key was rejected or lacks permission. Please verify GEMINI_API_KEY in Supabase secrets.'
        );
      }

      // If this model is deprecated/unavailable (404), jump straight to the next fallback model
      if (response.status === 404) {
        break;
      }

      // Transient high demand / rate limit (503, 500, 429): brief wait then retry, or move to fallback
      if (response.status === 503 || response.status === 500 || response.status === 429) {
        if (attempt === 1) {
          await sleep(850);
          continue;
        }
        break;
      }

      throw new Error(`Gemini API request failed (${response.status}). Please try again in a moment.`);
    }
  }

  if (lastStatus === 503 || lastStatus === 500) {
    throw new Error(
      'Google Gemini servers are experiencing a temporary high-demand spike right now. We automatically retried with backup Gemini models — please try again in 30–60 seconds.'
    );
  }
  if (lastStatus === 429) {
    throw new Error(
      'Gemini free-tier rate limit reached for this minute. Please wait ~30 seconds and click Retry.'
    );
  }

  throw new Error(
    `Could not reach an available Gemini model right now (${lastStatus || 'network'}): ${lastErrorSnippet}`
  );
}
