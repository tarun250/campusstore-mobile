import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { categories } from '../../data/categories';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);

  return (
    <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.screen}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      <View style={styles.content}>
        {category ? (
          <>
            <Text style={styles.title}>{category.name}</Text>
            <Text style={styles.copy}>Products coming next.</Text>
          </>
        ) : (
          <>
            <Text style={styles.title}>Category not found</Text>
            <Text style={styles.copy}>Go back to Home and choose an available category.</Text>
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: 20, gap: 8 },
  title: { color: '#19382D', fontSize: 32, fontWeight: '800' },
  copy: { color: '#4F6258', fontSize: 15, lineHeight: 22 },
});
