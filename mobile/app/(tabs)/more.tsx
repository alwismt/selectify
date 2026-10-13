import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { theme } from '@/theme';

const LINKS = [
  { label: 'Contact', href: '/(tabs)/more' as const },
  { label: 'Help & support', href: '/(tabs)/more' as const },
  { label: 'About Selectify', href: '/(tabs)/more' as const },
];

export default function MoreScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Text style={styles.heading}>More</Text>
      <View style={styles.list}>
        {LINKS.map((link) => (
          <Pressable
            key={link.label}
            style={styles.row}
            onPress={() => router.push(link.href)}
          >
            <Text style={styles.label}>{link.label}</Text>
            <Text style={styles.chevron}>›</Text>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  heading: {
    ...theme.typography.title,
    color: theme.colors.navy,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
  },
  list: { paddingHorizontal: theme.spacing.md },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.border,
  },
  label: { flex: 1, fontSize: 16, color: theme.colors.navy },
  chevron: { fontSize: 22, color: theme.colors.muted },
});
