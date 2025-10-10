import express from 'express';
import cors from 'cors';
import { randomInt, randomUUID } from 'crypto';
import { questionBank, tieBreakers } from '../src/lib/questionBank';
import type {
  AnswerRequest,
  AnswerResponse,
  FeedbackRequest,
  MoreRequest,
  RevealItem,
  RevealResponse,
  SlotPrompt,
  StartSessionResponse
} from '../src/lib/types';

const app = express();
const port = 4173;

app.use(cors());
app.use(express.json());

type Label = 'Primary' | 'Adjacent' | 'Wildcard';

type SessionRecord = {
  id: string;
  slots: SlotPrompt[];
  currentIndex: number;
  answered: number;
  usedTieBreaker: boolean;
  pendingTieBreaker: SlotPrompt | null;
  revealIndices: Record<Label, number>;
  lastItems: RevealItem[];
};

const sessions = new Map<string, SessionRecord>();

const movieBuckets: Record<Label, RevealItem[]> = {
  Primary: [
    {
      id: 'tt0102926',
      title: 'The Silence of the Lambs',
      year: 1991,
      poster_url: '/poster-placeholder.svg',
      label: 'Primary',
      tagline: 'Deliberate pacing, high tension release.',
      rationale: 'Lines up with your steady pulse and quiet focus.',
      final_score: 0.81,
      session_conf: 0.62,
      runtime_min: 118,
      primary_genre: 'Thriller'
    },
    {
      id: 'tt1375666',
      title: 'Inception',
      year: 2010,
      poster_url: '/poster-placeholder.svg',
      label: 'Primary',
      tagline: 'Layered ride with precise momentum.',
      rationale: 'Balances reflection with a kick of motion.',
      final_score: 0.79,
      session_conf: 0.6,
      runtime_min: 148,
      primary_genre: 'Sci-Fi'
    },
    {
      id: 'tt6751668',
      title: 'Parasite',
      year: 2019,
      poster_url: '/poster-placeholder.svg',
      label: 'Primary',
      tagline: 'Sharp social suspense with catharsis.',
      rationale: 'Maps to your lean-in curiosity tonight.',
      final_score: 0.77,
      session_conf: 0.58,
      runtime_min: 132,
      primary_genre: 'Drama'
    }
  ],
  Adjacent: [
    {
      id: 'tt0268126',
      title: 'Adaptation.',
      year: 2002,
      poster_url: '/poster-placeholder.svg',
      label: 'Adjacent',
      tagline: 'Meta spiral with wry humor.',
      rationale: 'Gives a thoughtful detour without losing warmth.',
      final_score: 0.68,
      session_conf: 0.54,
      runtime_min: 115,
      primary_genre: 'Comedy'
    },
    {
      id: 'tt1895315',
      title: 'Her',
      year: 2013,
      poster_url: '/poster-placeholder.svg',
      label: 'Adjacent',
      tagline: 'Soft future glow with emotional charge.',
      rationale: 'Keeps the connection theme alive in a new space.',
      final_score: 0.7,
      session_conf: 0.57,
      runtime_min: 126,
      primary_genre: 'Romance'
    },
    {
      id: 'tt0434409',
      title: 'V for Vendetta',
      year: 2005,
      poster_url: '/poster-placeholder.svg',
      label: 'Adjacent',
      tagline: 'Stylized resistance with measured fire.',
      rationale: 'Extends your momentum lean without losing depth.',
      final_score: 0.66,
      session_conf: 0.52,
      runtime_min: 132,
      primary_genre: 'Action'
    }
  ],
  Wildcard: [
    {
      id: 'tt5311514',
      title: 'Your Name',
      year: 2016,
      poster_url: '/poster-placeholder.svg',
      label: 'Wildcard',
      tagline: 'Body-swap odyssey threaded with longing.',
      rationale: 'Adds a cosmic twist while honoring feeling.',
      final_score: 0.63,
      session_conf: 0.5,
      runtime_min: 106,
      primary_genre: 'Animation'
    },
    {
      id: 'tt1531901',
      title: 'The Princess Bride',
      year: 1987,
      poster_url: '/poster-placeholder.svg',
      label: 'Wildcard',
      tagline: 'Storybook romp with quotable charm.',
      rationale: 'Lightens the mix without losing heart.',
      final_score: 0.6,
      session_conf: 0.48,
      runtime_min: 98,
      primary_genre: 'Adventure'
    },
    {
      id: 'tt0209144',
      title: 'Memento',
      year: 2000,
      poster_url: '/poster-placeholder.svg',
      label: 'Wildcard',
      tagline: 'Fragmented mystery built on memory.',
      rationale: 'Bends structure to keep your curiosity switched on.',
      final_score: 0.64,
      session_conf: 0.51,
      runtime_min: 113,
      primary_genre: 'Mystery'
    }
  ]
};

function selectVariantIndex(slot: SlotPrompt): number {
  const totalVariants = slot.prompt.variants.length;
  if (totalVariants <= 1) {
    return 0;
  }
  return randomInt(totalVariants);
}

function mapQuestionBankToSlots(): SlotPrompt[] {
  return questionBank.map((entry) => {
    const base: SlotPrompt = {
      slot: entry.slot,
      prompt: entry.prompt,
      chosen_variant_index: 0
    };
    return {
      ...base,
      chosen_variant_index: selectVariantIndex(base)
    };
  });
}

function buildTieBreaker(): SlotPrompt {
  const index = randomInt(tieBreakers.length);
  const definition = tieBreakers[index];
  return {
    slot: 0,
    prompt: definition,
    chosen_variant_index: 0
  };
}

function getNextItem(record: SessionRecord, label: Label): RevealItem {
  const bucket = movieBuckets[label];
  const index = record.revealIndices[label] % bucket.length;
  record.revealIndices[label] += 1;
  const item = bucket[index];
  return { ...item };
}

function prepareReveal(record: SessionRecord): RevealItem[] {
  const labels: Label[] = ['Primary', 'Adjacent', 'Wildcard'];
  const items = labels.map((label) => getNextItem(record, label));
  record.lastItems = items;
  return items;
}

app.post('/api/session/start', (_req, res) => {
  const id = randomUUID();
  const slots = mapQuestionBankToSlots();
  const session: SessionRecord = {
    id,
    slots,
    currentIndex: 1,
    answered: 0,
    usedTieBreaker: false,
    pendingTieBreaker: null,
    revealIndices: {
      Primary: 0,
      Adjacent: 0,
      Wildcard: 0
    },
    lastItems: []
  };
  sessions.set(id, session);
  const payload: StartSessionResponse = {
    session_id: id,
    slots
  };
  res.json(payload);
});

app.post('/api/session/answer', (req, res) => {
  const payload = req.body as AnswerRequest;
  const record = sessions.get(payload.session_id);
  if (!record) {
    return res.status(404).json({ error: 'Session not found' });
  }

  const response: AnswerResponse = {
    status: 'continue',
    progress: {
      answered: record.answered,
      total: 7
    }
  };

  if (record.pendingTieBreaker) {
    record.pendingTieBreaker = null;
    if (record.answered >= 7) {
      response.status = 'reveal';
      response.progress = {
        answered: record.answered,
        total: 7
      };
      return res.json(response);
    }
    const nextSlot = record.slots[record.currentIndex];
    record.currentIndex += 1;
    response.next = nextSlot;
    return res.json(response);
  }

  record.answered += 1;
  response.progress = {
    answered: record.answered,
    total: 7
  };

  if (!record.usedTieBreaker && record.answered === 3) {
    record.usedTieBreaker = true;
    record.pendingTieBreaker = buildTieBreaker();
    response.status = 'tiebreaker';
    response.next = record.pendingTieBreaker;
    return res.json(response);
  }

  if (record.answered >= 7 || record.currentIndex >= record.slots.length) {
    response.status = 'reveal';
    return res.json(response);
  }

  const nextSlot = record.slots[record.currentIndex];
  record.currentIndex += 1;
  response.next = nextSlot;
  return res.json(response);
});

app.post('/api/session/reveal', (req, res) => {
  const { session_id } = req.body as { session_id: string };
  const record = sessions.get(session_id);
  if (!record) {
    return res.status(404).json({ error: 'Session not found' });
  }
  const items = prepareReveal(record);
  const payload: RevealResponse = {
    items,
    notes: { filtered: false }
  };
  res.json(payload);
});

app.post('/api/session/feedback', (req, res) => {
  const payload = req.body as FeedbackRequest;
  const record = sessions.get(payload.session_id);
  if (!record) {
    return res.status(404).json({ error: 'Session not found' });
  }

  const existing = record.lastItems.find((item) => item.id === payload.item_id);
  if (!existing) {
    return res.json({});
  }

  const replacement = getNextItem(record, existing.label as Label);
  record.lastItems = record.lastItems.map((item) =>
    item.id === existing.id ? replacement : item
  );

  res.json({ replaced: replacement });
});

app.post('/api/session/more', (req, res) => {
  const payload = req.body as MoreRequest;
  const record = sessions.get(payload.session_id);
  if (!record) {
    return res.status(404).json({ error: 'Session not found' });
  }

  const items = prepareReveal(record);
  res.json({ items });
});

app.listen(port, () => {
  console.log(`Mock server listening on http://localhost:${port}`);
});
