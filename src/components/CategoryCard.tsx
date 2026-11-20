import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { Category } from '../data/categories';
import { catalogImages } from '../data/images';

type CategoryCardProps = {
  category: Category;
  onPress: () => void;
};

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Browse ${category.name}`}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Image source={catalogImages[category.image]} style={styles.image} accessible={false} />
      <View style={styles.caption}>
        <Text style={styles.name}>{category.name}</Text>
        <Text style={styles.arrow}>›</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { width: '48%', backgroundColor: '#FFF', borderRadius: 16, borderWidth: 1, borderColor: '#DCE2D8', overflow: 'hidden' },
  pressed: { opacity: 0.75 },
  image: { width: '100%', height: 92 },
  caption: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 5, padding: 11, minHeight: 49 },
  name: { flexShrink: 1, color: '#19382D', fontSize: 14, fontWeight: '800' },
  arrow: { color: '#365948', fontSize: 21, lineHeight: 23 },
});
