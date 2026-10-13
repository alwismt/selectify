/**
 * Selectify design tokens extracted from frontend/tailwind.config.ts
 * for shared use across web documentation and React Native themes.
 */
export const colors = {
  white: "#FFFFFF",
  background: "#FFFFFF",
  navy: "#1C274C",
  text: "#1C274C",
  muted: "#6B7280",
  body: "#6C6F93",
  primary: "#3C50E0",
  primaryDark: "#1C3FB7",
  primaryLight: "#5475E5",
  primaryLight5: "#E1E8FF",
  border: "#E5E7EB",
  gray1: "#F9FAFB",
  gray2: "#F3F4F6",
  gray3: "#E5E7EB",
  gray5: "#9CA3AF",
  gray6: "#6B7280",
  dark4: "#8D93A5",
  dark5: "#BBBEC9",
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const radius = {
  sm: 5,
  md: 10,
  lg: 12,
  full: 9999,
} as const;

export const typography = {
  body: { fontSize: 16, lineHeight: 24 },
  caption: { fontSize: 12, lineHeight: 16 },
  sectionTitle: { fontSize: 18, lineHeight: 24, fontWeight: "600" as const },
  title: { fontSize: 24, lineHeight: 32, fontWeight: "600" as const },
} as const;

export const designTokens = {
  colors,
  spacing,
  radius,
  typography,
} as const;

export type DesignTokens = typeof designTokens;
