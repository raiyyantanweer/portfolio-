export type CanvasCardId =
  | "profile"
  | "about"
  | "work"
  | "experience"
  | "stack"
  | "education"
  | "contact"
  | "resume"
  | "themes"
  | "now"
  | "notes"
  | "typing";

export interface CanvasCardMeta {
  id: CanvasCardId;
  title: string;
  pastel: string;
  defaultX: number;
  defaultY: number;
  width: number;
  heightHint: number;
  initialOpen: boolean;
}

export const CANVAS_CARDS: readonly CanvasCardMeta[] = [
  {
    id: "profile",
    title: "Raiyyan Tanweer",
    pastel: "#FFF2B2",
    defaultX: 430,
    defaultY: 160,
    width: 340,
    heightHint: 250,
    initialOpen: true,
  },
  {
    id: "work",
    title: "Work",
    pastel: "#C9F0D8",
    defaultX: 40,
    defaultY: 95,
    width: 360,
    heightHint: 370,
    initialOpen: true,
  },
  {
    id: "about",
    title: "About",
    pastel: "#FCE5A6",
    defaultX: 800,
    defaultY: 100,
    width: 370,
    heightHint: 320,
    initialOpen: true,
  },
  {
    id: "now",
    title: "Now",
    pastel: "#D7F5DF",
    defaultX: 430,
    defaultY: 440,
    width: 340,
    heightHint: 220,
    initialOpen: true,
  },
  {
    id: "themes",
    title: "Themes",
    pastel: "#F5D0FE",
    defaultX: 800,
    defaultY: 450,
    width: 370,
    heightHint: 280,
    initialOpen: true,
  },
  {
    id: "experience",
    title: "Experience",
    pastel: "#FBCFE8",
    defaultX: 60,
    defaultY: 500,
    width: 340,
    heightHint: 320,
    initialOpen: false,
  },
  {
    id: "stack",
    title: "Stack",
    pastel: "#BAE6FD",
    defaultX: 1200,
    defaultY: 130,
    width: 360,
    heightHint: 320,
    initialOpen: false,
  },
  {
    id: "education",
    title: "Education & Certs",
    pastel: "#DDD6FE",
    defaultX: 1200,
    defaultY: 480,
    width: 340,
    heightHint: 290,
    initialOpen: false,
  },
  {
    id: "contact",
    title: "Contact",
    pastel: "#C7F9CC",
    defaultX: 120,
    defaultY: 220,
    width: 330,
    heightHint: 240,
    initialOpen: false,
  },
  {
    id: "resume",
    title: "Résumé",
    pastel: "#FEF08A",
    defaultX: 480,
    defaultY: 120,
    width: 310,
    heightHint: 200,
    initialOpen: false,
  },
  {
    id: "notes",
    title: "Notes",
    pastel: "#FED7AA",
    defaultX: 840,
    defaultY: 220,
    width: 330,
    heightHint: 290,
    initialOpen: false,
  },
  {
    id: "typing",
    title: "Typing Test",
    pastel: "#A5F3FC",
    defaultX: 460,
    defaultY: 260,
    width: 360,
    heightHint: 260,
    initialOpen: false,
  },
] as const;

export function getCardMeta(id: string): CanvasCardMeta | undefined {
  return CANVAS_CARDS.find((c) => c.id === id);
}
