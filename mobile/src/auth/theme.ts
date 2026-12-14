import { colors, radius, spacing, type } from '../theme';

export const authTheme = {
  colors: {
    ...colors,
    primary: '#3925E8',
    primaryPressed: '#2F1DC7',
    primarySoft: '#F1EEFF',
    input: '#FCFBFF',
    success: '#20B968',
  },
  spacing,
  radius: {
    ...radius,
    input: 14,
    button: 14,
  },
  type,
  contentPadding: 22,
};
