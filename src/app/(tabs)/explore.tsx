import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExploreScreen() {
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Around the Quad</Text>
        <Text style={styles.copy}>Find campus essentials for whatever your day has in store.</Text>
        <View style={styles.panel}>
          <Text style={styles.panelTitle}>Before class</Text>
          <Text style={styles.copy}>Check Lecture Kit on Home for the supplies you need to take notes.</Text>
        </View>
        <View style={styles.panel}>
          <Text style={styles.panelTitle}>Between lectures</Text>
          <Text style={styles.copy}>Browse Study Breaks for quick snacks or Bottle Bar for a reusable bottle.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F8F7F2' },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: 20, gap: 12 },
  title: { color: '#19382D', fontSize: 34, fontWeight: '800' },
  panel: { backgroundColor: '#EDF1E2', borderRadius: 16, padding: 16, gap: 6 },
  panelTitle: { color: '#19382D', fontSize: 18, fontWeight: '800' },
  copy: { color: '#4F6258', fontSize: 15, lineHeight: 22 },
});
