import type { InterviewResult } from '@/types';

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';

export async function fetchInterviewResultsByUserId(
  userId: string,
  accessToken?: string | null
): Promise<InterviewResult[]> {
  const headers: HeadersInit = { 'Content-Type': 'application/json' };
  if (accessToken) headers['Authorization'] = `Bearer ${accessToken}`;

  const res = await fetch(`${API_BASE}/auth/v1/interviews/by-user/${encodeURIComponent(userId)}`, {
    headers,
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch interview results: ${res.status}`);
  }

  const data = await res.json();
  return Array.isArray(data) ? data : [];
}
