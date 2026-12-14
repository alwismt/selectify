import { BadgeCheck, MapPin, ShieldCheck, Store } from 'lucide-react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AccountHeader } from '@/account/components/AccountHeader';
import { useCatalog } from '@/api/CatalogContext';
import { useFavorites } from '@/api/FavoritesContext';
import {
  DiscoveryScreen,
  ProductGrid,
  SegmentTabs,
} from '@/discovery/components/DiscoveryPrimitives';
import type { BrandTab } from '@/discovery/types';
import { colors, radius, spacing } from '@/theme';

const tabs: BrandTab[] = ['Products', 'About', 'Reviews'];

export default function BrandStoreRoute() {
  const { brand } = useLocalSearchParams<{ brand?: string }>();
  const storeName = brand ? `${brand}` : 'Selectify Audio';
  const { products } = useCatalog();
  const { favorites, toggleFavorite } = useFavorites();
  const [tab, setTab] = useState<BrandTab>('Products');
  const [following, setFollowing] = useState(false);

  const openProduct = (id?: number) => {
    if (!id) return;
    router.push(`/(shop)/(tabs)/product/${id}`);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <AccountHeader onBack={() => router.back()} />
      <DiscoveryScreen>
        <View style={styles.hero}>
          <View style={styles.logo}>
            <Store size={35} color={colors.primary} />
          </View>
          <View style={styles.heroCopy}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>{storeName}</Text>
              <BadgeCheck size={17} color={colors.primary} />
            </View>
            <Text style={styles.meta}>Official store · presentation only</Text>
          </View>
          <Pressable
            onPress={() => setFollowing(!following)}
            style={[styles.follow, following && styles.following]}
          >
            <Text style={[styles.followText, following && styles.followingText]}>
              {following ? 'Following' : 'Follow'}
            </Text>
          </Pressable>
        </View>
        <Text style={styles.tagline}>
          Sound made personal. Explore premium audio designed for everyday listening.
        </Text>
        <View style={styles.stats}>
          <Stat value="—" label="Store rating" />
          <Stat value="—" label="Positive" />
          <Stat value="—" label="Ships in" />
        </View>
        <SegmentTabs items={tabs} active={tab} onChange={setTab} />
        {tab === 'Products' && (
          <View style={styles.content}>
            <ProductGrid
              products={products}
              favorites={favorites}
              onFavorite={toggleFavorite}
              onAdd={(product) => openProduct(product.numericId)}
              onProduct={(product) => openProduct(product.numericId)}
            />
            {!products.length && (
              <Text style={styles.body}>No products loaded from the backend yet.</Text>
            )}
          </View>
        )}
        {tab === 'About' && (
          <View style={styles.content}>
            <Text style={styles.heading}>Our story</Text>
            <Text style={styles.body}>
              Brand store details are presentation-only. There is no merchant storefront endpoint for
              shoppers on the current backend.
            </Text>
            <Info
              icon={<BadgeCheck size={20} color={colors.primary} />}
              title="Verified official store"
              body="Authentic products with manufacturer support."
            />
            <Info
              icon={<ShieldCheck size={20} color={colors.primary} />}
              title="2-year warranty"
              body="Easy support and protected purchases."
            />
            <Info
              icon={<MapPin size={20} color={colors.primary} />}
              title="Based in Berlin"
              body="Designing audio products since 2018."
            />
          </View>
        )}
        {tab === 'Reviews' && (
          <View style={styles.content}>
            <Text style={styles.body}>
              Product reviews are not supported by the backend. This tab preserves the original UI
              without fabricated review data.
            </Text>
          </View>
        )}
      </DiscoveryScreen>
    </View>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.meta}>{label}</Text>
    </View>
  );
}

function Info({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <View style={styles.info}>
      <View style={styles.infoIcon}>{icon}</View>
      <View style={styles.infoCopy}>
        <Text style={styles.infoTitle}>{title}</Text>
        <Text style={styles.body}>{body}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.xl },
  logo: {
    width: 68,
    height: 68,
    borderRadius: radius.lg,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroCopy: { flex: 1, marginLeft: spacing.md },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  name: { color: colors.ink, fontSize: 19, fontWeight: '900' },
  meta: { color: colors.muted, fontSize: 10, marginTop: 3 },
  follow: {
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: 9,
  },
  following: { backgroundColor: colors.primarySoft },
  followText: { color: colors.white, fontSize: 10, fontWeight: '800' },
  followingText: { color: colors.primary },
  tagline: { color: colors.body, fontSize: 12, lineHeight: 18, marginTop: spacing.lg },
  stats: {
    flexDirection: 'row',
    marginVertical: spacing.xl,
    backgroundColor: colors.lavender,
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
  },
  stat: { flex: 1, alignItems: 'center' },
  statValue: { color: colors.ink, fontSize: 14, fontWeight: '900' },
  content: { marginTop: spacing.xl },
  heading: { color: colors.ink, fontSize: 19, fontWeight: '900', marginBottom: spacing.sm },
  body: { color: colors.body, fontSize: 11, lineHeight: 17 },
  info: {
    flexDirection: 'row',
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    marginTop: spacing.md,
  },
  infoIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoCopy: { flex: 1, marginLeft: spacing.md },
  infoTitle: { color: colors.ink, fontSize: 12, fontWeight: '800', marginBottom: 3 },
});
