import { colors, radius, spacing, typography } from '@selectify/shared';

export { colors, radius, spacing, typography };

export const theme = {
  colors: {
    ...colors,
    /** Alias used by existing mobile screens */
    primary: colors.primary,
    text: colors.navy,
    background: colors.background,
    muted: colors.muted,
    border: colors.border,
  },
  spacing,
  radius,
  typography: {
    ...typography,
    body: typography.body,
    title: typography.title,
  },
} as const;

export type Theme = typeof theme;
