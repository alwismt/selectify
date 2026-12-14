import { BadgeCheck, Mail } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import { authTheme } from '../theme';

export function AuthIllustration({ verified = false }: { verified?: boolean }) {
  return (
    <View style={styles.wrap}>
      <View style={styles.blobLarge} />
      <View style={styles.blobSmall} />
      <View style={styles.envelope}>
        <Mail size={54} color={authTheme.colors.white} strokeWidth={1.7} />
      </View>
      {verified && (
        <View style={styles.check}>
          <BadgeCheck size={28} color={authTheme.colors.white} fill={authTheme.colors.primary} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: 190,
    height: 150,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  blobLarge: {
    position: 'absolute',
    width: 166,
    height: 112,
    borderRadius: 58,
    backgroundColor: authTheme.colors.primarySoft,
    transform: [{ rotate: '-7deg' }],
  },
  blobSmall: {
    position: 'absolute',
    width: 76,
    height: 76,
    borderRadius: 38,
    right: 12,
    top: 22,
    backgroundColor: '#E4DEFF',
  },
  envelope: {
    width: 92,
    height: 68,
    borderRadius: authTheme.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: authTheme.colors.primary,
    shadowColor: authTheme.colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.22,
    shadowRadius: 16,
    elevation: 5,
  },
  check: {
    position: 'absolute',
    right: 38,
    bottom: 28,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: authTheme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: authTheme.colors.white,
  },
});
