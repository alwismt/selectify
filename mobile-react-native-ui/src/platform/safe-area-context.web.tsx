import { forwardRef, type PropsWithChildren } from 'react';
import { StyleSheet, View, type ViewProps, type ViewStyle } from 'react-native';

type Edge = 'top' | 'right' | 'bottom' | 'left';

export function SafeAreaProvider({ children }: PropsWithChildren) {
  return <View style={styles.provider}>{children}</View>;
}

export const SafeAreaView = forwardRef<View, ViewProps & { edges?: readonly Edge[] }>(
  ({ edges = ['top', 'right', 'bottom', 'left'], style, ...props }, ref) => {
    // Device mockups can draw a notch without exposing non-zero CSS env insets.
    // The fluid fallback scales with the viewport; real browser insets always win.
    const insetStyle = {
      paddingTop: edges.includes('top')
        ? 'max(env(safe-area-inset-top, 0px), clamp(28px, 6svh, 56px))'
        : 0,
      paddingRight: edges.includes('right') ? 'env(safe-area-inset-right, 0px)' : 0,
      paddingBottom: edges.includes('bottom')
        ? 'max(env(safe-area-inset-bottom, 0px), clamp(8px, 2svh, 20px))'
        : 0,
      paddingLeft: edges.includes('left') ? 'env(safe-area-inset-left, 0px)' : 0,
    } as unknown as ViewStyle;
    return <View ref={ref} {...props} style={[style, insetStyle]} />;
  },
);

SafeAreaView.displayName = 'SafeAreaView';

const styles = StyleSheet.create({
  provider: { flex: 1, minHeight: 0 },
});
