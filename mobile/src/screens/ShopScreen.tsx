import { FlatList, StyleSheet, Text, View } from 'react-native';
import { theme } from '../theme/theme';
import { PRODUCTS, type Product } from '../data/products';

function ProductCard({ product }: { product: Product }) {
  return (
    <View style={styles.card}>
      <View style={styles.skuRow}>
        <Text style={styles.sku}>{product.sku}</Text>
        {product.price && <Text style={styles.price}>{product.price}</Text>}
      </View>
      <Text style={styles.name}>{product.skuLabel}</Text>
      <Text style={styles.body}>{product.short}</Text>
    </View>
  );
}

export function ShopScreen() {
  return (
    <View style={styles.screen}>
      <FlatList
        data={PRODUCTS}
        keyExtractor={(p) => p.sku}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.eyebrow}>SHOP</Text>
            <Text style={styles.title}>The Wov3 recovery collection</Text>
          </View>
        }
        renderItem={({ item }) => <ProductCard product={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  list: { padding: theme.spacing(5), gap: theme.spacing(4) },
  header: { marginBottom: theme.spacing(3), gap: theme.spacing(2) },
  eyebrow: { fontSize: 12, fontWeight: '600', letterSpacing: 1.5, color: theme.colors.fgMute },
  title: { fontSize: 26, fontWeight: '700', letterSpacing: -0.4, color: theme.colors.fg },
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing(4),
    gap: theme.spacing(1),
    marginBottom: theme.spacing(3),
  },
  skuRow: { flexDirection: 'row', justifyContent: 'space-between' },
  sku: { fontSize: 12, fontWeight: '700', color: theme.colors.accent, letterSpacing: 0.5 },
  price: { fontSize: 13, color: theme.colors.fgMute },
  name: { fontSize: 17, fontWeight: '700', color: theme.colors.fg },
  body: { fontSize: 14, lineHeight: 20, color: theme.colors.fgMute },
});
