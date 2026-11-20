import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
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
        <FlatList
          data={categoryProducts}
          renderItem={({ item }) => <ProductCard product={item} onAdd={handleAdd} />}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.content}
          columnWrapperStyle={styles.row}
          ListHeaderComponent={
            <View style={styles.header}>
              <Text style={styles.title}>{category.name}</Text>
              <Text style={styles.copy}>
                {categoryProducts.length} {categoryProducts.length === 1 ? 'product' : 'products'}
              </Text>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyTitle}>No products yet</Text>
              <Text style={styles.copy}>This category is waiting for its first items. Browse another category from Home.</Text>
            </View>
          }
        />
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
  row: { justifyContent: 'space-between', marginBottom: 12 },
  header: { marginBottom: 14, gap: 4 },
  empty: { backgroundColor: '#EDF1E2', borderRadius: 16, padding: 16, gap: 6 },
  emptyTitle: { color: '#19382D', fontSize: 19, fontWeight: '800' },
  title: { color: '#19382D', fontSize: 32, fontWeight: '800' },
  copy: { color: '#4F6258', fontSize: 15, lineHeight: 22 },
});
