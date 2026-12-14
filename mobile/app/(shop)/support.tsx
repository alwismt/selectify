import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { AccountHeader } from '@/account/components/AccountHeader';
import { Screen } from '@/components/Screen';
import { colors, layout, spacing } from '@/theme';

export default function SupportRoute() {
  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <AccountHeader onBack={() => router.back()} />
      <Screen>
        <Text style={styles.title}>Help & Support</Text>
        <Text style={styles.note}>Contact support through your Selectify account email channels. This screen is informational only.</Text>
      </Screen>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    marginHorizontal: layout.contentPadding,
    marginTop: spacing.xl,
    color: colors.ink,
    fontSize: 28,
    fontWeight: '800',
  },
  note: {
    marginHorizontal: layout.contentPadding,
    marginTop: spacing.md,
    color: colors.body,
    fontSize: 13,
    lineHeight: 20,
  },
});
