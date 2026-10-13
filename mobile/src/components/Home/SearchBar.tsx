import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';

import { theme } from '@/theme';

type Props = {
  placeholder?: string;
};

export function SearchBar({
  placeholder = 'Search in Selectify',
}: Props) {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const submit = () => {
    const q = query.trim();
    router.push({
      pathname: '/search',
      params: q ? { q } : {},
    });
  };

  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.dark5}
          returnKeyType="search"
          onSubmitEditing={submit}
          style={styles.input}
          accessibilityLabel={placeholder}
        />
        <Pressable
          onPress={submit}
          style={styles.button}
          accessibilityRole="button"
          accessibilityLabel="Search"
        >
          <Ionicons name="search" size={20} color={theme.colors.white} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.sm,
    paddingBottom: theme.spacing.md,
    backgroundColor: theme.colors.background,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'stretch',
    height: 46,
  },
  input: {
    flex: 1,
    backgroundColor: theme.colors.gray1,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRightWidth: 0,
    borderTopLeftRadius: theme.radius.md,
    borderBottomLeftRadius: theme.radius.md,
    paddingHorizontal: theme.spacing.md,
    fontSize: 16,
    color: theme.colors.navy,
  },
  button: {
    width: 52,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.primary,
    borderTopRightRadius: theme.radius.md,
    borderBottomRightRadius: theme.radius.md,
  },
});
