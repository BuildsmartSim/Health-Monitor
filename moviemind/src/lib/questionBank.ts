import type { PromptDefinition, PromptVariant } from './types';

type QuestionSlot = {
  slot: number;
  key:
    | 'atmosphere'
    | 'orientation'
    | 'color'
    | 'memory'
    | 'energy'
    | 'company'
    | 'after_effect';
  prompt: PromptDefinition;
};

const createVariants = (
  canonPrompt: string,
  canonA: string,
  canonB: string,
  variant1Prompt: string,
  variant1A: string,
  variant1B: string,
  variant2Prompt: string,
  variant2A: string,
  variant2B: string
): PromptVariant[] => [
  { prompt: canonPrompt, options: [canonA, canonB] },
  { prompt: variant1Prompt, options: [variant1A, variant1B] },
  { prompt: variant2Prompt, options: [variant2A, variant2B] }
];

export const questionBank: QuestionSlot[] = [
  {
    slot: 1,
    key: 'atmosphere',
    prompt: {
      canon: 'Tonight feels more like…',
      variants: createVariants(
        'Tonight feels more like…',
        'A quiet rainy window',
        'A buzzing neon street',
        'Pick the scene:',
        'Lamplight on a wet sill',
        'Music leaking from a doorway',
        'First step outside is to…',
        'Breathe the cool rain',
        'Follow the glow and noise'
      )
    }
  },
  {
    slot: 2,
    key: 'orientation',
    prompt: {
      canon: 'Which word feels heavier right now?',
      variants: createVariants(
        'Which word feels heavier right now?',
        'Escape',
        'Explore',
        'Tonight you want to…',
        'Switch off',
        'Lean in',
        'Choose a pull:',
        'Distance',
        'Discovery'
      )
    }
  },
  {
    slot: 3,
    key: 'color',
    prompt: {
      canon: 'If tonight were a color:',
      variants: createVariants(
        'If tonight were a color:',
        'Indigo',
        'Amber',
        'Choose a tone:',
        'Deep blue',
        'Warm gold',
        'The light is:',
        'Cool and still',
        'Soft and bright'
      )
    }
  },
  {
    slot: 4,
    key: 'memory',
    prompt: {
      canon: 'Memory vibe:',
      variants: createVariants(
        'Memory vibe:',
        'Find an old photo and linger',
        'Leave the past and chase something new',
        'Pull of time:',
        'Sit with what was',
        'Move toward what’s next',
        'Direction:',
        'Hold',
        'Hunt'
      )
    }
  },
  {
    slot: 5,
    key: 'energy',
    prompt: {
      canon: 'Energy check:',
      variants: createVariants(
        'Energy check:',
        'Sink into a cocoon',
        'Get a spark',
        'Tempo:',
        'Unwind',
        'Ignite',
        'Body says:',
        'Rest',
        'Move'
      )
    }
  },
  {
    slot: 6,
    key: 'company',
    prompt: {
      canon: 'Company:',
      variants: createVariants(
        'Company:',
        'Solo/quiet company',
        'Shared/lively company',
        'Room feel:',
        'Low voices',
        'Many voices',
        'Crowd level:',
        'One or two',
        'A room of faces'
      )
    }
  },
  {
    slot: 7,
    key: 'after_effect',
    prompt: {
      canon: 'After the credits, you want to feel…',
      variants: createVariants(
        'After the credits, you want to feel…',
        'Moved (catharsis)',
        'Charged (momentum)',
        'Endpoint:',
        'Release',
        'Lift',
        'What should linger:',
        'A feeling',
        'A charge'
      )
    }
  }
];

export const tieBreakers: PromptDefinition[] = [
  {
    canon: 'Right now feels closer to…',
    variants: [
      { prompt: 'Right now feels closer to…', options: ['A steady heartbeat', 'A quickened pulse'] }
    ]
  },
  {
    canon: 'Choose the seat:',
    variants: [
      { prompt: 'Choose the seat:', options: ['Corner cushion', 'Front row'] }
    ]
  }
];

export const acknowledgements = ['Noted.', 'Recorded.', 'Okay.', 'Proceeding.'];

export const halfwayLine = 'Halfway.';
export const resultsReadyLine = 'Results ready.';
