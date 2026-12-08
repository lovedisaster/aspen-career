// Oxblood & Parchment palette, taken from the Claude Design canvas.
export const theme = {
  colors: {
    accent: "#482524", // oxblood — primary buttons, CTA band
    accentHover: "#2E1716",
    page: "#FCFAF7", // page background
    parchment: "#F7F3ED", // hero / alt sections
    warmWhite: "#FFFCF7",
    warmParchment: "#F5F0E8",
    softSand: "#EAE0D4",
    paper: "#FFFEFC", // cards
    placeholder: "#EFE7DD", // photo placeholders
    onAccent: "#F5F0E8", // text on oxblood
    onAccentMuted: "#E3D3C5",
    ink: "#272522", // body text
    inkSoft: "#3D3631",
    muted: "#57504A",
    brown: "#795443", // eyebrow labels
    tan: "#956D59", // rules, ticks
    line: "#C5B39D", // borders
    lineSoft: "#DCCDBB",
  },
  maxWidth: "1200px",
  radius: { sm: "2px", md: "4px" },
  mobile: "@media (max-width: 720px)",
} as const;

export type AppTheme = typeof theme;
