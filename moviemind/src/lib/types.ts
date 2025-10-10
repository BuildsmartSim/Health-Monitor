export type Choice = 'A' | 'B';

export interface PromptVariant {
  prompt: string;
  options: [string, string];
}

export interface PromptDefinition {
  canon: string;
  variants: PromptVariant[];
}

export interface SlotPrompt {
  slot: number;
  prompt: PromptDefinition;
  chosen_variant_index: number;
}

export interface StartSessionRequest {
  client_id?: string;
  locale?: string;
}

export interface StartSessionResponse {
  session_id: string;
  slots: SlotPrompt[];
}

export type AnswerStatus = 'continue' | 'reveal' | 'tiebreaker';

export interface AnswerRequest {
  session_id: string;
  slot: number;
  choice: Choice;
  response_ms: number;
}

export interface AnswerResponse {
  status: AnswerStatus;
  next?: SlotPrompt;
  progress: {
    answered: number;
    total: number;
  };
}

export interface RevealItem {
  id: string;
  title: string;
  year: number;
  poster_url?: string;
  label: 'Primary' | 'Adjacent' | 'Wildcard';
  tagline: string;
  rationale: string;
  final_score: number;
  session_conf: number;
  runtime_min?: number;
  primary_genre?: string;
  content_flags?: {
    has_sensitive?: boolean;
  };
}

export interface RevealResponse {
  items: RevealItem[];
  notes?: {
    filtered?: boolean;
  };
}

export type FeedbackAction = 'seen' | 'not_for_me' | 'save';

export interface FeedbackRequest {
  session_id: string;
  item_id: string;
  action: FeedbackAction;
}

export interface FeedbackResponse {
  replaced?: RevealItem;
}

export type MoreMode = 'reshuffle' | 'refine';

export interface MoreRequest {
  session_id: string;
  mode: MoreMode;
}

export interface MoreResponse {
  items: RevealItem[];
}

export interface SessionProgress {
  answered: number;
  total: number;
}

export interface SessionState {
  sessionId: string;
  slots: SlotPrompt[];
  progress: SessionProgress;
  answers: Array<{ slot: number; choice: Choice }>;
}

export interface Acknowledgement {
  message: string;
  key: string;
}
