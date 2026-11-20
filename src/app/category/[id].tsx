import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductCard from '../../components/ProductCard';
import { categories } from '../../data/categories';
import { products, type Product } from '../../data/products';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  function handleAdd(product: Product) {
    Alert.alert(product.name, 'Cart is coming soon.');
  }

  return (
    <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.screen}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      {category ? (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>{category.name}</Text>
          <View style={styles.grid}>
            {categoryProducts.map((product) => (
              <ProductCard key={product.id} product={product} onAdd={handleAdd} />
            ))}
          </View>
        </ScrollView>
      ) : (
        <View style={styles.content}>
          <Text style={styles.title}>Category not found</Text>
          <Text style={styles.copy}>Go back to Home and choose an available category.</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: 20, gap: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 12, rowGap: 12, marginTop: 8 },
  title: { color: '#19382D', fontSize: 32, fontWeight: '800' },
  copy: { color: '#4F6258', fontSize: 15, lineHeight: 22 },
});
