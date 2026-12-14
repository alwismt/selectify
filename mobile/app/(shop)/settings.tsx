import { API_PATHS, userFileUrl } from '@selectify/shared';
import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '@/api/AuthContext';
import { getApiClient, getTokenManager } from '@/api/client';
import { getApiBaseUrl } from '@/api/env';
import { AccountHeader } from '@/account/components/AccountHeader';
import { Screen } from '@/components/Screen';
import { colors, layout, radius, spacing } from '@/theme';

type UserFile = { id?: string };

export default function SettingsRoute() {
  const { user, onUnauthorized, refreshUser } = useAuth();
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  const loadImage = async () => {
    setLoading(true);
    try {
      const client = getApiClient(onUnauthorized);
      const file = await client.apiClientGet<UserFile | Record<string, never>>(API_PATHS.userMe);
      const id = file && 'id' in file ? String(file.id ?? '') : '';
      setImageUrl(id ? userFileUrl(id) : '');
    } catch {
      setImageUrl('');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadImage();
  }, [onUnauthorized]);

  const upload = async () => {
    setMessage('');
    const picked = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.85,
    });
    if (picked.canceled || !picked.assets[0]) return;
    const asset = picked.assets[0];
    setBusy(true);
    try {
      const cookie = await getTokenManager().getCookieHeader();
      const form = new FormData();
      form.append('image', {
        uri: asset.uri,
        name: 'profile.jpg',
        type: asset.mimeType || 'image/jpeg',
      } as unknown as Blob);
      const res = await fetch(`${getApiBaseUrl()}${API_PATHS.userMe}`, {
        method: 'POST',
        headers: cookie ? { Cookie: cookie } : undefined,
        body: form,
      });
      if (!res.ok) throw new Error(`Upload failed (${res.status})`);
      await loadImage();
      await refreshUser();
      setMessage('Profile photo updated.');
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    setBusy(true);
    setMessage('');
    try {
      const client = getApiClient(onUnauthorized);
      await client.apiClientDelete(API_PATHS.userMe);
      setImageUrl('');
      setMessage('Profile photo removed.');
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Delete failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <AccountHeader onBack={() => router.back()} />
      <Screen>
        <Text style={styles.title}>Account Settings</Text>
        <Text style={styles.row}>Email: {user?.email}</Text>
        <Text style={styles.row}>Phone: {user?.phone}</Text>
        <Text style={styles.section}>Profile photo</Text>
        {loading ? (
          <ActivityIndicator color={colors.primary} />
        ) : imageUrl ? (
          <Image source={{ uri: imageUrl }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.avatarEmpty]}>
            <Text style={styles.avatarText}>
              {`${user?.first_name?.[0] ?? ''}${user?.last_name?.[0] ?? ''}`.toUpperCase() || '?'}
            </Text>
          </View>
        )}
        <Pressable style={styles.button} onPress={upload} disabled={busy}>
          <Text style={styles.buttonText}>{busy ? 'Working…' : 'Upload photo'}</Text>
        </Pressable>
        {!!imageUrl && (
          <Pressable style={styles.secondary} onPress={remove} disabled={busy}>
            <Text style={styles.secondaryText}>Remove photo</Text>
          </Pressable>
        )}
        {!!message && <Text style={styles.message}>{message}</Text>}
        <Text style={styles.note}>Profile field editing is not available (no user PATCH endpoint).</Text>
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
  row: {
    marginHorizontal: layout.contentPadding,
    marginTop: spacing.md,
    color: colors.body,
    fontSize: 14,
  },
  section: {
    marginHorizontal: layout.contentPadding,
    marginTop: spacing.xl,
    color: colors.ink,
    fontWeight: '800',
  },
  avatar: {
    marginHorizontal: layout.contentPadding,
    marginTop: spacing.md,
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.lavender,
  },
  avatarEmpty: { alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary },
  avatarText: { color: colors.white, fontWeight: '800', fontSize: 24 },
  button: {
    marginHorizontal: layout.contentPadding,
    marginTop: spacing.lg,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: { color: colors.white, fontWeight: '800' },
  secondary: {
    marginHorizontal: layout.contentPadding,
    marginTop: spacing.sm,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryText: { color: colors.primary, fontWeight: '800' },
  message: { marginHorizontal: layout.contentPadding, marginTop: spacing.md, color: colors.primary },
  note: {
    marginHorizontal: layout.contentPadding,
    marginTop: spacing.lg,
    color: colors.muted,
    fontSize: 12,
  },
});
