export type ThemeMode = "light" | "dark";

export interface ThemePalette {
  id: string;
  name: string;
  mode: ThemeMode;
  bg: string;
  surface: string;
  ink: string;
  muted: string;
  accent: string;
  line: string;
  grid: string;
  glow: string;
  cursorGlow: string;
  navBg: string;
  accentInk: string;
}

export const THEME_PALETTES: readonly ThemePalette[] = [
  // Light themes
  {
    id: "cream",
    name: "Cream",
    mode: "light",
    bg: "#F4F1EA",
    surface: "#FBFAF6",
    ink: "#141414",
    muted: "#5B5B55",
    accent: "#FFD60A",
    line: "#141414",
    grid: "rgba(20, 20, 20, 0.07)",
    glow: "rgba(255, 214, 10, 0.32)",
    cursorGlow: "rgba(255, 214, 10, 0.24)",
    navBg: "rgba(244, 241, 234, 0.85)",
    accentInk: "#141414",
  },
  {
    id: "rose-pine-dawn",
    name: "Rosé Pine Dawn",
    mode: "light",
    bg: "#FAF4ED",
    surface: "#FFFAF3",
    ink: "#575279",
    muted: "#797593",
    accent: "#EA9D34",
    line: "#575279",
    grid: "rgba(87, 82, 121, 0.08)",
    glow: "rgba(234, 157, 52, 0.28)",
    cursorGlow: "rgba(234, 157, 52, 0.2)",
    navBg: "rgba(250, 244, 237, 0.85)",
    accentInk: "#26233A",
  },
  {
    id: "gruvbox-light",
    name: "Gruvbox Light",
    mode: "light",
    bg: "#FBF1C7",
    surface: "#F2E5BC",
    ink: "#3C3836",
    muted: "#7C6F64",
    accent: "#D79921",
    line: "#3C3836",
    grid: "rgba(60, 56, 54, 0.08)",
    glow: "rgba(215, 153, 33, 0.28)",
    cursorGlow: "rgba(215, 153, 33, 0.2)",
    navBg: "rgba(251, 241, 199, 0.85)",
    accentInk: "#282828",
  },
  {
    id: "solarized-light",
    name: "Solarized Light",
    mode: "light",
    bg: "#FDF6E3",
    surface: "#EEE8D5",
    ink: "#073642",
    muted: "#586E75",
    accent: "#B58900",
    line: "#073642",
    grid: "rgba(7, 54, 66, 0.08)",
    glow: "rgba(181, 137, 0, 0.25)",
    cursorGlow: "rgba(181, 137, 0, 0.18)",
    navBg: "rgba(253, 246, 227, 0.85)",
    accentInk: "#002B36",
  },
  {
    id: "catppuccin-latte",
    name: "Catppuccin Latte",
    mode: "light",
    bg: "#EFF1F5",
    surface: "#FFFFFF",
    ink: "#4C4F69",
    muted: "#6C6F85",
    accent: "#DF8E1D",
    line: "#4C4F69",
    grid: "rgba(76, 79, 105, 0.08)",
    glow: "rgba(223, 142, 29, 0.25)",
    cursorGlow: "rgba(223, 142, 29, 0.18)",
    navBg: "rgba(239, 241, 245, 0.85)",
    accentInk: "#1E1E2E",
  },

  // Dark themes
  {
    id: "midnight",
    name: "Default Dark",
    mode: "dark",
    bg: "#15151F",
    surface: "#1C1C2A",
    ink: "#C9CCF5",
    muted: "#8E91B8",
    accent: "#E3B778",
    line: "#C9CCF5",
    grid: "rgba(201, 204, 245, 0.07)",
    glow: "rgba(227, 183, 120, 0.18)",
    cursorGlow: "rgba(227, 183, 120, 0.14)",
    navBg: "rgba(21, 21, 31, 0.85)",
    accentInk: "#15151F",
  },
  {
    id: "catppuccin-mocha",
    name: "Catppuccin Mocha",
    mode: "dark",
    bg: "#1E1E2E",
    surface: "#262637",
    ink: "#CDD6F4",
    muted: "#9399B2",
    accent: "#F9E2AF",
    line: "#CDD6F4",
    grid: "rgba(205, 214, 244, 0.07)",
    glow: "rgba(249, 226, 175, 0.16)",
    cursorGlow: "rgba(249, 226, 175, 0.12)",
    navBg: "rgba(30, 30, 46, 0.85)",
    accentInk: "#1E1E2E",
  },
  {
    id: "rose-pine",
    name: "Rosé Pine",
    mode: "dark",
    bg: "#191724",
    surface: "#1F1D2E",
    ink: "#E0DEF4",
    muted: "#908CAA",
    accent: "#F6C177",
    line: "#E0DEF4",
    grid: "rgba(224, 222, 244, 0.07)",
    glow: "rgba(246, 193, 119, 0.16)",
    cursorGlow: "rgba(246, 193, 119, 0.12)",
    navBg: "rgba(25, 23, 36, 0.85)",
    accentInk: "#191724",
  },
  {
    id: "nord",
    name: "Nord",
    mode: "dark",
    bg: "#2E3440",
    surface: "#3B4252",
    ink: "#ECEFF4",
    muted: "#A6B2C7",
    accent: "#EBCB8B",
    line: "#D8DEE9",
    grid: "rgba(216, 222, 233, 0.07)",
    glow: "rgba(235, 203, 139, 0.16)",
    cursorGlow: "rgba(235, 203, 139, 0.12)",
    navBg: "rgba(46, 52, 64, 0.85)",
    accentInk: "#2E3440",
  },
  {
    id: "gruvbox-dark",
    name: "Gruvbox Dark",
    mode: "dark",
    bg: "#282828",
    surface: "#32302F",
    ink: "#EBDBB2",
    muted: "#A89984",
    accent: "#FABD2F",
    line: "#EBDBB2",
    grid: "rgba(235, 219, 178, 0.07)",
    glow: "rgba(250, 189, 47, 0.16)",
    cursorGlow: "rgba(250, 189, 47, 0.12)",
    navBg: "rgba(40, 40, 40, 0.85)",
    accentInk: "#282828",
  },
  {
    id: "dracula",
    name: "Dracula",
    mode: "dark",
    bg: "#282A36",
    surface: "#313444",
    ink: "#F8F8F2",
    muted: "#A4AACE",
    accent: "#F1FA8C",
    line: "#F8F8F2",
    grid: "rgba(248, 248, 242, 0.07)",
    glow: "rgba(241, 250, 140, 0.15)",
    cursorGlow: "rgba(241, 250, 140, 0.11)",
    navBg: "rgba(40, 42, 54, 0.85)",
    accentInk: "#282A36",
  },
  {
    id: "tokyo-night",
    name: "Tokyo Night",
    mode: "dark",
    bg: "#1A1B26",
    surface: "#24283B",
    ink: "#C0CAF5",
    muted: "#8A95C9",
    accent: "#E0AF68",
    line: "#C0CAF5",
    grid: "rgba(192, 202, 245, 0.07)",
    glow: "rgba(224, 175, 104, 0.16)",
    cursorGlow: "rgba(224, 175, 104, 0.12)",
    navBg: "rgba(26, 27, 38, 0.85)",
    accentInk: "#1A1B26",
  },
  {
    id: "solarized-dark",
    name: "Solarized Dark",
    mode: "dark",
    bg: "#002B36",
    surface: "#073642",
    ink: "#EEE8D5",
    muted: "#93A1A1",
    accent: "#B58900",
    line: "#93A1A1",
    grid: "rgba(147, 161, 161, 0.08)",
    glow: "rgba(181, 137, 0, 0.18)",
    cursorGlow: "rgba(181, 137, 0, 0.12)",
    navBg: "rgba(0, 43, 54, 0.85)",
    accentInk: "#002B36",
  },
  {
    id: "one-dark",
    name: "One Dark",
    mode: "dark",
    bg: "#282C34",
    surface: "#2F343F",
    ink: "#ABB2BF",
    muted: "#848B98",
    accent: "#E5C07B",
    line: "#ABB2BF",
    grid: "rgba(171, 178, 191, 0.07)",
    glow: "rgba(229, 192, 123, 0.16)",
    cursorGlow: "rgba(229, 192, 123, 0.12)",
    navBg: "rgba(40, 44, 52, 0.85)",
    accentInk: "#282C34",
  },
] as const;

export function getPaletteById(id: string | null | undefined): ThemePalette | undefined {
  if (!id) return undefined;
  return THEME_PALETTES.find((palette) => palette.id === id);
}

/**
 * Applies a theme palette to CSS variables on documentElement and persists choice to localStorage.
 */
export function applyThemePalette(palette: ThemePalette): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.setAttribute("data-theme", palette.mode);
  root.setAttribute("data-palette", palette.id);

  root.style.setProperty("--bg", palette.bg);
  root.style.setProperty("--surface", palette.surface);
  root.style.setProperty("--ink", palette.ink);
  root.style.setProperty("--muted", palette.muted);
  root.style.setProperty("--accent", palette.accent);
  root.style.setProperty("--line", palette.line);
  root.style.setProperty("--grid", palette.grid);
  root.style.setProperty("--glow", palette.glow);
  root.style.setProperty("--cursor-glow", palette.cursorGlow);
  root.style.setProperty("--nav-bg", palette.navBg);
  root.style.setProperty("--accent-ink", palette.accentInk);

  try {
    window.localStorage.setItem("theme", palette.mode);
    window.localStorage.setItem("theme-palette", palette.id);
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }

  window.dispatchEvent(new Event("portfolio-theme-change"));
}
