import type {
  AnswerRequest,
  AnswerResponse,
  FeedbackRequest,
  FeedbackResponse,
  MoreRequest,
  MoreResponse,
  RevealResponse,
  StartSessionRequest,
  StartSessionResponse
} from './types';

const JSON_HEADERS = {
  'Content-Type': 'application/json'
};

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || res.statusText);
  }
  return res.json() as Promise<T>;
}

export async function startSession(payload: StartSessionRequest = {}): Promise<StartSessionResponse> {
  const res = await fetch('/api/session/start', {
    method: 'POST',
    headers: JSON_HEADERS,
    body: JSON.stringify(payload)
  });
  return handleResponse<StartSessionResponse>(res);
}

export async function answerCard(payload: AnswerRequest): Promise<AnswerResponse> {
  const res = await fetch('/api/session/answer', {
    method: 'POST',
    headers: JSON_HEADERS,
    body: JSON.stringify(payload)
  });
  return handleResponse<AnswerResponse>(res);
}

export async function revealMovies(sessionId: string): Promise<RevealResponse> {
  const res = await fetch('/api/session/reveal', {
    method: 'POST',
    headers: JSON_HEADERS,
    body: JSON.stringify({ session_id: sessionId })
  });
  return handleResponse<RevealResponse>(res);
}

export async function sendFeedback(payload: FeedbackRequest): Promise<FeedbackResponse> {
  const res = await fetch('/api/session/feedback', {
    method: 'POST',
    headers: JSON_HEADERS,
    body: JSON.stringify(payload)
  });
  return handleResponse<FeedbackResponse>(res);
}

export async function requestMore(payload: MoreRequest): Promise<MoreResponse> {
  const res = await fetch('/api/session/more', {
    method: 'POST',
    headers: JSON_HEADERS,
    body: JSON.stringify(payload)
  });
  return handleResponse<MoreResponse>(res);
}
