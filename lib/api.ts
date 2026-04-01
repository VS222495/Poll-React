import { NewParticipantForm, NewPollForm, Poll, pollListSchema } from "./schema";

const API_URL = "https://v0-game-poll-api.vercel.app";

const parseApiResponse = async <T>(res: Response): Promise<T> => {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`HTTP ${res.status}: ${text}`);
  }
  const json = await res.json();
  if (!json.success) {
    throw new Error(json.error || "API returned an error");
  }
  return json.data as T;
};

export async function getPolls(): Promise<Poll[]> {
  const res = await fetch(`${API_URL}/api/polls`);
  const raw = await parseApiResponse<Poll[]>(res);

  pollListSchema.parse({ success: true, data: raw, count: raw.length });
  return raw;
}

export async function createPoll(body: NewPollForm): Promise<Poll> {
  const res = await fetch(`${API_URL}/api/polls`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return parseApiResponse<Poll>(res);
}

export async function deletePoll(pollId: string): Promise<void> {
  const res = await fetch(`${API_URL}/api/polls/${pollId}`, { method: "DELETE" });
  await parseApiResponse<void>(res);
}

export async function addParticipant(pollId: string, body: NewParticipantForm): Promise<void> {
  const res = await fetch(`${API_URL}/api/polls/${pollId}/participants`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  await parseApiResponse<void>(res);
}

export async function drawWinner(pollId: string): Promise<Poll> {
  const res = await fetch(`${API_URL}/api/polls/${pollId}/winner`, { method: "POST" });
  return parseApiResponse<Poll>(res);
}

export async function clearWinner(pollId: string): Promise<void> {
  const res = await fetch(`${API_URL}/api/polls/${pollId}/winner`, { method: "DELETE" });
  await parseApiResponse<void>(res);
}
