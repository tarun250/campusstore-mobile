import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductCard from '../../components/ProductCard';
import { supabase, supabaseConfigError } from '../../../utils/supabase';
import { normalizeCategory, type Category, type CategoryRow } from '../../types/category';
import { normalizeProduct, type Product, type ProductRow } from '../../types/product';

type DetailState =
  | { id: string; status: 'loading' }
  | { id: string; status: 'error'; message: string }
  | { id: string; status: 'ready'; category: Category | null; products: Product[] };

export default function CategoryScreen() {
  const { id: routeId } = useLocalSearchParams<{ id: string }>();
  const id = routeId ?? '';
  const validId = /^[1-9]\d*$/.test(id) && Number(id) <= 2147483647;
  const [detail, setDetail] = useState<DetailState>({ id, status: 'loading' });
  const current = detail.id === id ? detail : undefined;
  const category = current?.status === 'ready' ? current.category : null;
  const categoryProducts = current?.status === 'ready' ? current.products : [];
  const cells = categoryProducts.length % 2 === 0 ? categoryProducts : [...categoryProducts, null];

  useEffect(() => {
    if (!validId) return;
    let active = true;
    setDetail({ id, status: 'loading' });

    async function loadCatalogue() {
      if (!supabase) {
        setDetail({ id, status: 'error', message: supabaseConfigError });
        return;
      }

      try {
        const categoryId = Number(id);
        const [categoryResult, productsResult] = await Promise.all([
          supabase.from('category').select('id, name, image').eq('id', categoryId).maybeSingle(),
          supabase.from('products')
            .select('id, name, image, category_id, quantity, price')
            .eq('category_id', categoryId)
            .order('id'),
        ]);

        if (!active) return;
        if (categoryResult.error) throw categoryResult.error;
        if (productsResult.error) throw productsResult.error;
        const row: CategoryRow | null = categoryResult.data;
        const rows: ProductRow[] = productsResult.data;
        setDetail({
          id,
          status: 'ready',
          category: row ? normalizeCategory(row) : null,
          products: rows.map(normalizeProduct),
        });
      } catch {
        if (active) setDetail({ id, status: 'error', message: 'Could not load this catalogue. Check your connection, then reopen the category.' });
      }
    }

    void loadCatalogue();
    return () => { active = false; };
  }, [id, validId]);

  function handleAdd(product: Product) {
    Alert.alert(product.name, 'Cart is coming soon.');
  }

  return (
    <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.screen}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      {validId && (!current || current.status === 'loading') ? (
        <View style={styles.content}>
          <Text accessibilityLiveRegion="polite" style={styles.copy}>Loading catalogue…</Text>
        </View>
      ) : validId && current?.status === 'error' ? (
        <View style={styles.content}>
          <Text accessibilityRole="alert" style={styles.copy}>{current.message}</Text>
        </View>
      ) : category ? (
        <FlatList
          data={cells}
          renderItem={({ item }) => item ? (
            <ProductCard product={item} onAdd={handleAdd} />
          ) : (
            <View style={styles.spacer} />
          )}
          keyExtractor={(item) => item?.id ?? 'layout-spacer'}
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
  spacer: { width: '48%' },
  row: { justifyContent: 'space-between', marginBottom: 12 },
  header: { marginBottom: 14, gap: 4 },
  empty: { backgroundColor: '#EDF1E2', borderRadius: 16, padding: 16, gap: 6 },
  emptyTitle: { color: '#19382D', fontSize: 19, fontWeight: '800' },
  title: { color: '#19382D', fontSize: 32, fontWeight: '800' },
  copy: { color: '#4F6258', fontSize: 15, lineHeight: 22 },
});
