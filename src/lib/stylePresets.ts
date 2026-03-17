import type { PieceThemeName } from "./pieceThemes";

export type StylePresetName = "royal" | "vintage" | "midnight" | "obsidian" | "neo";

export type StylePreset = {
  name: StylePresetName;
  label: string;
  description: string;
  pieceTheme: PieceThemeName;
  lightSquare: string;
  darkSquare: string;
  selectedRing: string;
  moveHint: string;
  accent: string;
  panelBackground: string;
  panelBorder: string;
  pageBackground: string;
};

export const STYLE_PRESETS: Record<StylePresetName, StylePreset> = {
  royal: {
    name: "royal",
    label: "Royal Court",
    description: "Bright ivory pieces on a warm tournament board.",
    pieceTheme: "royal",
    lightSquare: "#f5e2c1",
    darkSquare: "#9c6a42",
    selectedRing: "#f3d556",
    moveHint: "rgba(33, 151, 94, 0.68)",
    accent: "#4969d9",
    panelBackground: "rgba(255, 247, 233, 0.94)",
    panelBorder: "rgba(124, 82, 50, 0.18)",
    pageBackground:
      "radial-gradient(circle at top, rgba(248, 235, 216, 0.98), rgba(126, 82, 49, 0.96))",
  },
  vintage: {
    name: "vintage",
    label: "Old Library",
    description: "Carved wooden pieces with a faded parchment board.",
    pieceTheme: "vintage",
    lightSquare: "#ddd0b4",
    darkSquare: "#785740",
    selectedRing: "#ddb667",
    moveHint: "rgba(146, 101, 40, 0.58)",
    accent: "#936945",
    panelBackground: "rgba(241, 231, 213, 0.95)",
    panelBorder: "rgba(105, 78, 54, 0.22)",
    pageBackground:
      "radial-gradient(circle at top, rgba(244, 234, 216, 0.98), rgba(110, 83, 58, 0.96))",
  },
  midnight: {
    name: "midnight",
    label: "Midnight Glass",
    description: "Cool slate squares with luminous high-contrast pieces.",
    pieceTheme: "midnight",
    lightSquare: "#b7c8dc",
    darkSquare: "#46576f",
    selectedRing: "#84dbff",
    moveHint: "rgba(56, 189, 248, 0.54)",
    accent: "#63a4ff",
    panelBackground: "rgba(8, 15, 29, 0.9)",
    panelBorder: "rgba(148, 163, 184, 0.22)",
    pageBackground: "radial-gradient(circle at top, rgba(30, 45, 70, 0.98), rgba(5, 8, 16, 1))",
  },
  obsidian: {
    name: "obsidian",
    label: "Obsidian",
    description: "Silver and bronze pieces on dark slate board. No backgrounds.",
    pieceTheme: "obsidian",
    lightSquare: "#4a5568",
    darkSquare: "#1e293b",
    selectedRing: "#94a3b8",
    moveHint: "rgba(148, 163, 184, 0.4)",
    accent: "#64748b",
    panelBackground: "rgba(30, 41, 59, 0.92)",
    panelBorder: "rgba(71, 85, 105, 0.4)",
    pageBackground:
      "radial-gradient(circle at top, rgba(51, 65, 85, 0.98), rgba(15, 23, 42, 0.98))",
  },
  neo: {
    name: "neo",
    label: "Neo",
    description: "Chess.com/Lichess style: Cburnett piece set on classic green board.",
    pieceTheme: "neo",
    lightSquare: "#eeeed2",
    darkSquare: "#769656",
    selectedRing: "#f7f769",
    moveHint: "rgba(247, 247, 105, 0.5)",
    accent: "#588045",
    panelBackground: "rgba(238, 238, 210, 0.95)",
    panelBorder: "rgba(118, 150, 86, 0.3)",
    pageBackground:
      "radial-gradient(circle at top, rgba(238, 238, 210, 0.98), rgba(200, 210, 170, 0.96))",
  },
};

export const STYLE_PRESET_OPTIONS = Object.values(STYLE_PRESETS);
