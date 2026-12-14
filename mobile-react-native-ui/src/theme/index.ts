import { Platform } from 'react-native';

export const colors = {
  primary: '#5125F5', primaryDark: '#3011B9', primarySoft: '#F3F0FF',
  lavender: '#F3F0FF', lavenderStrong: '#E5DDFD', ink: '#111128',
  body: '#4D4B62', muted: '#88869A', border: '#E9E7F0', white: '#FFFFFF',
  canvas: '#F5F3FF', yellow: '#FFB800', red: '#FF4D5A',
};
export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24, xxxl: 32 };
export const radius = { sm: 10, md: 14, lg: 18, xl: 24, pill: 999 };
export const type = {
  regular: Platform.select({ web: 'DM Sans', default: 'System' }),
  medium: Platform.select({ web: 'DM Sans', default: 'System' }),
  bold: Platform.select({ web: 'DM Sans', default: 'System' }),
};
export const shadow = {
  card: { shadowColor: colors.ink, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.06, shadowRadius: 12, elevation: 2 },
};
export const layout = { mobileMaxWidth: 430, tabBarHeight: 72, contentPadding: 18 };
