import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { theme } from '@/theme';

type Promo = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  cta: string;
};

const PROMOS: Promo[] = [
  {
    id: 'latest-tech',
    eyebrow: 'LATEST TECH',
    title: 'Upgrade\nYour World',
    subtitle: 'Top brands. Great prices.\nBetter choices.',
    cta: 'Shop Now →',
  },
];

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - theme.spacing.md * 2;

export function PromoBanner() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const listRef = useRef<FlatList<Promo>>(null);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const x = e.nativeEvent.contentOffset.x;
    const next = Math.round(x / (CARD_WIDTH + theme.spacing.sm));
    if (next !== index) setIndex(next);
  };

  return (
    <View style={styles.section}>
      <FlatList
        ref={listRef}
        horizontal
        pagingEnabled={false}
        decelerationRate="fast"
        snapToInterval={CARD_WIDTH + theme.spacing.sm}
        data={PROMOS}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <LinearGradient
            colors={['#E1E8FF', '#F5F7FF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.card}
          >
            <View style={styles.copy}>
              <Text style={styles.eyebrow}>{item.eyebrow}</Text>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.subtitle}>{item.subtitle}</Text>
              <Pressable
                style={styles.cta}
                onPress={() => router.push('/(tabs)/categories')}
                accessibilityRole="button"
                accessibilityLabel="Shop Now"
              >
                <Text style={styles.ctaText}>{item.cta}</Text>
              </Pressable>
            </View>
            <View style={styles.art}>
              <View style={styles.artBlob} />
              <Text style={styles.artLabel}>Tech</Text>
            </View>
          </LinearGradient>
        )}
      />
      {PROMOS.length > 1 ? (
        <View style={styles.dots}>
          {PROMOS.map((p, i) => (
            <View
              key={p.id}
              style={[styles.dot, i === index && styles.dotActive]}
            />
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: theme.spacing.lg,
  },
  list: {
    paddingHorizontal: theme.spacing.md,
  },
  card: {
    width: CARD_WIDTH,
    minHeight: 168,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    flexDirection: 'row',
    overflow: 'hidden',
    marginRight: theme.spacing.sm,
  },
  copy: {
    flex: 1,
    paddingRight: theme.spacing.sm,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: theme.colors.primary,
    marginBottom: 6,
  },
  title: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700',
    color: theme.colors.navy,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 18,
    color: theme.colors.muted,
    marginBottom: theme.spacing.md,
  },
  cta: {
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: theme.radius.sm,
  },
  ctaText: {
    color: theme.colors.white,
    fontWeight: '600',
    fontSize: 13,
  },
  art: {
    width: 96,
    alignItems: 'center',
    justifyContent: 'center',
  },
  artBlob: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: 'rgba(60, 80, 224, 0.18)',
  },
  artLabel: {
    position: 'absolute',
    fontWeight: '700',
    color: theme.colors.primary,
    fontSize: 16,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginTop: theme.spacing.sm,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.colors.gray3,
  },
  dotActive: {
    backgroundColor: theme.colors.primary,
    width: 14,
  },
});
