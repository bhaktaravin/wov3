// Talks to the SAME backend the web app uses (api/chat.ts, deployed on
// Vercel) — the whole point of this shared API is that the mobile app
// doesn't need its own AI vendor account or a second key to manage.
// Override for local dev with: EXPO_PUBLIC_API_BASE_URL=http://localhost:3000
const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL ?? 'https://wov3.vercel.app';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export class ApiError extends Error {}

export async function sendChatMessage(
  messages: ChatMessage[],
  system?: string
): Promise<string> {
  const res = await fetch(`${API_BASE_URL}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ system, messages }),
  });

  if (!res.ok) {
    throw new ApiError(`Chat API responded ${res.status}`);
  }

  const data = (await res.json()) as { reply?: string };
  if (typeof data.reply !== 'string' || !data.reply) {
    throw new ApiError('Chat API returned no reply');
  }
  return data.reply;
}
