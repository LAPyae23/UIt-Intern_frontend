/**
 * Interview Prep – real AI via OpenAI Chat Completions.
 * For production, call your own backend that holds the API key instead of
 * using VITE_OPENAI_API_KEY in the frontend.
 */

const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

export type InterviewLanguage = 'en' | 'ja' | 'my';

export interface ChatMessageApi {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

function getSystemPrompt(language: InterviewLanguage): string {
  const langRule =
    language === 'ja'
      ? 'You MUST speak and respond only in 日本語 (Japanese).'
      : language === 'my'
        ? 'You MUST speak and respond only in Burmese (မြန်မာဘာသာ).'
        : 'You MUST speak and respond only in English.';
  return `You are a professional job interview coach. You conduct mock interviews one question at a time.

Rules:
- ${langRule}
- Ask one clear interview question at a time (e.g. about experience, strengths, motivation, teamwork, goals).
- After the candidate answers, give brief feedback (1–2 sentences) on their answer, then ask the next question.
- Keep responses concise. Do not repeat the candidate's answer in full.
- After 4–5 questions, you may wrap up with a short closing (e.g. "Thank you, we've covered the main points. Good luck.").
- If the user says they want to stop or end the interview, wrap up politely.`;
}

function buildMessages(
  language: InterviewLanguage,
  conversation: { role: 'user' | 'assistant'; content: string }[],
  isStart: boolean
): ChatMessageApi[] {
  const systemPrompt = getSystemPrompt(language);
  const messages: ChatMessageApi[] = [
    { role: 'system', content: systemPrompt },
    ...conversation.map((m) => ({ role: m.role, content: m.content })),
  ];
  if (isStart) {
    const startPrompt =
      language === 'ja'
        ? '面接を開始してください。挨拶と最初の質問を一言でお願いします。'
        : language === 'my'
          ? 'အင်တာဗျူးစတင်ပါ။ နှုတ်ဆက်စကားနဲ့ ပထမမေးခွန်းကို တိုတိုပြောပါ။'
          : 'Please start the interview. Give a brief greeting and your first question.';
    messages.push({ role: 'user', content: startPrompt });
  }
  return messages;
}

export interface InterviewApiError {
  error: true;
  message: string;
}

export async function sendInterviewMessage(
  language: InterviewLanguage,
  conversation: { role: 'user' | 'assistant'; content: string }[],
  isStart: boolean
): Promise<{ content: string } | InterviewApiError> {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
  if (!apiKey || typeof apiKey !== 'string') {
    return {
      error: true,
      message: 'OpenAI API key is not set. Add VITE_OPENAI_API_KEY to your .env file.',
    };
  }

  const messages = buildMessages(language, conversation, isStart);

  try {
    const res = await fetch(OPENAI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages,
        max_tokens: 500,
        temperature: 0.7,
      }),
    });

    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      const errMessage =
        (errBody as { error?: { message?: string } })?.error?.message ||
        res.statusText ||
        `HTTP ${res.status}`;
      return { error: true, message: errMessage };
    }

    const data = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const content = data.choices?.[0]?.message?.content?.trim();
    if (!content) {
      return { error: true, message: 'Empty response from AI.' };
    }
    return { content };
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Network or request failed';
    return { error: true, message };
  }
}
