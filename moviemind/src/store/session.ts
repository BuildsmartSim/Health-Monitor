import { acknowledgements } from '../lib/questionBank';
import type { PromptVariant, SlotPrompt } from '../lib/types';

export function createAcknowledgementCycler() {
  let index = 0;
  return function nextAcknowledgement() {
    const ack = acknowledgements[index % acknowledgements.length];
    index += 1;
    return ack;
  };
}

export function extractVariant(slot: SlotPrompt): PromptVariant {
  return slot.prompt.variants[slot.chosen_variant_index] ?? slot.prompt.variants[0];
}

export function describePrompt(slot: SlotPrompt): string {
  const variant = extractVariant(slot);
  const prefix = slot.slot > 0 ? `Card ${slot.slot} of 7.` : 'Tie-breaker card.';
  return `${prefix} ${variant.prompt}. Option A: ${variant.options[0]}. Option B: ${variant.options[1]}.`;
}
