import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { catalogImages } from '../data/images';
import type { Product } from '../data/products';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <View style={styles.card}>
      <Image source={catalogImages[product.image]} style={styles.image} accessible={false} />
      <View style={styles.body}>
        <Text numberOfLines={2} style={styles.name}>{product.name}</Text>
        <Text style={styles.quantity}>{product.quantity}</Text>
        <View style={styles.footer}>
          <Text style={styles.price}>₹{product.price}</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name}`}
            onPress={() => onAdd(product)}
            style={({ pressed }) => [styles.add, pressed && styles.pressed]}
          >
            <Text style={styles.addLabel}>ADD</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: '48%', backgroundColor: '#FFF', borderRadius: 16, borderWidth: 1, borderColor: '#DCE2D8', overflow: 'hidden' },
  image: { width: '100%', height: 100 },
  body: { flex: 1, padding: 10 },
  name: { color: '#19382D', fontSize: 15, lineHeight: 19, minHeight: 38, fontWeight: '800' },
  quantity: { color: '#52665B', fontSize: 13, marginBottom: 7 },
  footer: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 5, marginTop: 'auto' },
  price: { color: '#19382D', fontSize: 16, fontWeight: '800' },
  add: { backgroundColor: '#DCE9B7', borderRadius: 12, minHeight: 44, minWidth: 49, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 7 },
  pressed: { opacity: 0.7 },
  addLabel: { color: '#173C32', fontSize: 12, fontWeight: '800' },
});
