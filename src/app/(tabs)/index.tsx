import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '../../components/CategoryCard';
import { supabase, supabaseConfigError } from '../../../utils/supabase';
import { normalizeCategory, type Category, type CategoryRow } from '../../types/category';

type CategoryState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; items: Category[] };

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const trimmedQuery = searchQuery.trim();
  const [catalogue, setCatalogue] = useState<CategoryState>({ status: 'loading' });

  useEffect(() => {
    let active = true;

    async function loadCategories() {
      if (!supabase) {
        setCatalogue({ status: 'error', message: supabaseConfigError });
        return;
      }

      try {
        const { data, error } = await supabase
          .from('category')
          .select('id, name, image')
          .order('id');

        if (!active) return;
        if (error) throw error;
        const rows: CategoryRow[] = data;
        setCatalogue({ status: 'ready', items: rows.map(normalizeCategory) });
      } catch {
        if (active) {
          setCatalogue({ status: 'error', message: 'Could not load categories. Check your connection and reopen Home.' });
        }
      }
    }

    void loadCategories();
    return () => { active = false; };
  }, []);

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <Text style={styles.wordmark}>CampusStore</Text>
            <Text style={styles.location}>North Quad</Text>
          </View>
          <Text style={styles.tagline}>Ready for your next class.</Text>
          <Text style={styles.headerCopy}>Everyday essentials for life on campus.</Text>
        </View>

        <Text style={styles.searchLabel}>Search CampusStore</Text>
        <View style={styles.searchBar}>
          <TextInput
            accessibilityLabel="Search CampusStore"
            placeholder="Try notebooks or trail mix"
            placeholderTextColor="#64716A"
            style={styles.input}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Clear search"
              onPress={() => setSearchQuery('')}
              style={styles.clear}
            >
              <Text style={styles.clearLabel}>Clear</Text>
            </Pressable>
          )}
        </View>
        {trimmedQuery.length > 0 && (
          <Text accessibilityLiveRegion="polite" style={styles.preview}>Searching for: {trimmedQuery}</Text>
        )}

        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.intro}>Find supplies for the lecture hall, the library, and the dorm.</Text>
        {catalogue.status === 'loading' && (
          <Text accessibilityLiveRegion="polite" style={styles.status}>Loading categories…</Text>
        )}
        {catalogue.status === 'error' && (
          <Text accessibilityRole="alert" style={styles.error}>{catalogue.message}</Text>
        )}
        {catalogue.status === 'ready' && (
          catalogue.items.length === 0 ? (
            <Text style={styles.status}>No categories yet. Check back soon.</Text>
          ) : (
            <View style={styles.grid}>
              {catalogue.items.map((category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  onPress={() => router.push({ pathname: '/category/[id]', params: { id: category.id } })}
                />
              ))}
            </View>
          )
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F8F7F2' },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: 20, paddingBottom: 28 },
  header: { backgroundColor: '#173C32', borderRadius: 24, padding: 20 },
  headerRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  wordmark: { color: '#F9FBF4', fontSize: 18, fontWeight: '800' },
  location: { color: '#173C32', backgroundColor: '#DCE9B7', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20, fontSize: 12, fontWeight: '700' },
  tagline: { color: '#F9FBF4', fontSize: 36, lineHeight: 40, fontWeight: '800', marginTop: 24 },
  headerCopy: { color: '#D4E2D8', fontSize: 14, lineHeight: 20, marginTop: 10 },
  searchLabel: { color: '#263D32', fontWeight: '700', fontSize: 13, marginTop: 23, marginBottom: 7 },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DCE2D8', borderRadius: 14 },
  input: { flex: 1, minHeight: 48, paddingHorizontal: 12, fontSize: 15, color: '#19382D' },
  clear: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 12 },
  clearLabel: { color: '#244D3C', fontWeight: '800' },
  preview: { marginTop: 8, color: '#4F6258' },
  status: { marginTop: 14, color: '#4F6258', lineHeight: 22 },
  error: { marginTop: 14, color: '#8F362B', lineHeight: 22 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12, marginTop: 14 },
  sectionTitle: { color: '#19382D', fontSize: 25, fontWeight: '800', marginTop: 22 },
  intro: { color: '#4F6258', fontSize: 14, lineHeight: 20, marginTop: 5 },
});
