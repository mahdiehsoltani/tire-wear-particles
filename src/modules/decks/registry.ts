import type { DeckDefinition } from "@/shared/types/presentation";
import { TWP_DECK } from "./tire-wear-particles/registry";

export const ALL_DECKS: DeckDefinition[] = [TWP_DECK];

export function getDeckById(deckId: string): DeckDefinition | undefined {
  return ALL_DECKS.find((deck) => deck.id === deckId);
}
