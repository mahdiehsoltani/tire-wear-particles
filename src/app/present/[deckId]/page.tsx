import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDeckById } from "@/modules/decks/registry";
import { PresentationExperience } from "@/modules/presentation";

interface PresentDeckPageProps {
  params: {
    deckId: string;
  };
}

export function generateMetadata({ params }: PresentDeckPageProps): Metadata {
  const deck = getDeckById(params.deckId);
  if (!deck) {
    return {
      title: "Presentation Not Found",
    };
  }

  return {
    title: `${deck.meta.topic} | ${deck.meta.course}`,
    description: deck.meta.subtitle,
  };
}

export default function PresentDeckPage({ params }: PresentDeckPageProps) {
  const deck = getDeckById(params.deckId);

  if (!deck) {
    notFound();
  }

  return (
    <PresentationExperience
      scenes={deck.scenes}
      theme={deck.theme}
      meta={deck.meta}
    />
  );
}