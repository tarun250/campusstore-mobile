import { Tabs } from 'expo-router';
import { Text } from 'react-native';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: '#1C513C',
      tabBarInactiveTintColor: '#52665B',
      tabBarStyle: { backgroundColor: '#FDFDF8', borderTopColor: '#DCE2D8' },
      tabBarLabelStyle: { fontWeight: '700', fontSize: 12 },
    }}>
      <Tabs.Screen name="index" options={{
        title: 'Home',
        tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 25 }}>⌂</Text>,
      }} />
      <Tabs.Screen name="explore" options={{
        title: 'Explore',
        tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 21 }}>◇</Text>,
      }} />
    </Tabs>
  );
}
