import { ChevronDown, Heart, Minus, Plus, ShoppingCart, Star } from 'lucide-react-native';
import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { formatPrice, products } from '../../data/catalog';
import { colors, radius, spacing } from '../../theme';
import type { Product } from '../../types';
import { DiscoveryScreen } from '../components/DiscoveryPrimitives';

const sections = ['Details', 'Key Features', 'What’s in the Box', 'Specifications', 'Warranty & Support', 'Reviews', 'Q&A'];

export function ProductDetailsScreen({ product = products[0], favorite, onFavorite, onAdd }: { product?: Product; favorite: boolean; onFavorite: () => void; onAdd: () => void }) {
  const { width } = useWindowDimensions();
  const [page, setPage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [color, setColor] = useState('Black');
  const [open, setOpen] = useState('Details');
  const gallery = [product.image, products[1].image, products[2].image];
  const galleryWidth = Math.min(width, 430) - 36;
  return <DiscoveryScreen>
    <View style={styles.gallery}>
      <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false} onMomentumScrollEnd={event => setPage(Math.round(event.nativeEvent.contentOffset.x / galleryWidth))}>
        {gallery.map((image, index) => <View key={index} style={[styles.slide, { width: galleryWidth }]}><Image source={image} resizeMode="contain" style={styles.image} /></View>)}
      </ScrollView>
      <Pressable onPress={onFavorite} style={styles.favorite}><Heart size={21} color={colors.primary} fill={favorite ? colors.primary : 'transparent'} /></Pressable>
      <View style={styles.dots}>{gallery.map((_, index) => <View key={index} style={[styles.dot, index === page && styles.dotActive]} />)}</View>
    </View>
    <Text style={styles.name}>{product.name}</Text>
    <Text style={styles.description}>Premium sound, thoughtful design and all-day comfort for work, travel and everything between.</Text>
    <View style={styles.rating}><Star size={15} color={colors.yellow} fill={colors.yellow} /><Text style={styles.ratingText}>{product.rating} ({product.reviews} reviews)</Text></View>
    <View style={styles.priceRow}><Text style={styles.price}>{formatPrice(product.price)}</Text>{product.originalPrice && <Text style={styles.original}>{formatPrice(product.originalPrice)}</Text>}<Text style={styles.discount}>{product.discount ?? '-20%'}</Text></View>
    <Text style={styles.label}>Colour: <Text style={styles.value}>{color}</Text></Text>
    <View style={styles.colors}>{['Black', 'White', 'Purple'].map((item, index) => <Pressable key={item} onPress={() => setColor(item)} style={[styles.color, { backgroundColor: [colors.ink, colors.white, colors.primary][index] }, color === item && styles.colorActive]} />)}</View>
    <View style={styles.buyRow}><View style={styles.quantity}><Pressable onPress={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={18} color={colors.ink} /></Pressable><Text style={styles.quantityText}>{quantity}</Text><Pressable onPress={() => setQuantity(quantity + 1)}><Plus size={18} color={colors.ink} /></Pressable></View><Pressable onPress={onAdd} style={styles.add}><ShoppingCart size={20} color={colors.white} /><Text style={styles.addText}>Add to Cart</Text></Pressable></View>
    <View style={styles.sections}>{sections.map(section => <Pressable key={section} onPress={() => setOpen(open === section ? '' : section)} style={styles.section}><View style={styles.sectionTop}><Text style={styles.sectionTitle}>{section}</Text><ChevronDown size={18} color={colors.body} /></View>{open === section && <Text style={styles.sectionBody}>{section === 'Details' ? 'Engineered with premium materials, intuitive controls and reliable wireless connectivity.' : `Explore complete ${section.toLowerCase()} information for this product.`}</Text>}</Pressable>)}</View>
  </DiscoveryScreen>;
}

const styles = StyleSheet.create({
  gallery: { height: 285, borderRadius: radius.xl, backgroundColor: colors.lavender, overflow: 'hidden' },
  slide: { height: 255, alignItems: 'center', justifyContent: 'center' }, image: { width: '90%', height: '90%' },
  favorite: { position: 'absolute', right: 14, top: 14, width: 38, height: 38, borderRadius: 19, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' },
  dots: { position: 'absolute', bottom: 12, alignSelf: 'center', flexDirection: 'row', gap: 5 }, dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.lavenderStrong }, dotActive: { width: 20, backgroundColor: colors.primary },
  name: { color: colors.ink, fontSize: 25, lineHeight: 30, fontWeight: '800', marginTop: spacing.lg },
  description: { color: colors.body, fontSize: 12, lineHeight: 18, marginTop: spacing.sm },
  rating: { flexDirection: 'row', gap: 5, alignItems: 'center', marginTop: spacing.md }, ratingText: { color: colors.body, fontSize: 11 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.md }, price: { color: colors.ink, fontSize: 25, fontWeight: '800' }, original: { color: colors.muted, fontSize: 12, textDecorationLine: 'line-through' }, discount: { color: colors.red, fontSize: 11, fontWeight: '800', backgroundColor: colors.primarySoft, paddingHorizontal: 8, paddingVertical: 4, borderRadius: radius.pill },
  label: { color: colors.body, fontSize: 12, marginTop: spacing.lg }, value: { color: colors.ink, fontWeight: '800' },
  colors: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.sm }, color: { width: 30, height: 30, borderRadius: 15, borderWidth: 1, borderColor: colors.border }, colorActive: { borderWidth: 3, borderColor: colors.primary },
  buyRow: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.xl }, quantity: { width: 115, height: 50, borderRadius: radius.md, backgroundColor: colors.lavender, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around' }, quantityText: { color: colors.ink, fontSize: 15, fontWeight: '800' },
  add: { flex: 1, height: 50, borderRadius: radius.md, backgroundColor: colors.primary, flexDirection: 'row', gap: spacing.sm, alignItems: 'center', justifyContent: 'center' }, addText: { color: colors.white, fontSize: 14, fontWeight: '800' },
  sections: { marginTop: spacing.xl, borderTopWidth: 1, borderColor: colors.border }, section: { paddingVertical: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border }, sectionTop: { flexDirection: 'row', justifyContent: 'space-between' }, sectionTitle: { color: colors.ink, fontSize: 13, fontWeight: '800' }, sectionBody: { color: colors.body, fontSize: 11, lineHeight: 17, marginTop: spacing.sm },
});
