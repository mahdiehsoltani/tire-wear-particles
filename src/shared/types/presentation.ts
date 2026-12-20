import type { ComponentType } from "react";

export type PresentationTheme = "bio-cellular" | "eco-particulate";

export interface SceneComponentProps {
  isActive: boolean;
  sceneIndex: number;
}

export interface SceneDefinition {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  tag: string;
  component: ComponentType<SceneComponentProps>;
}

export interface PresentationMeta {
  topic: string;
  subtitle: string;
  course: string;
  semester: string;
  department: string;
  instructor: string;
  presenters: string[];
}

export interface DeckDefinition {
  id: string;
  theme: PresentationTheme;
  themeLabel: string;
  meta: PresentationMeta;
  scenes: SceneDefinition[];
}