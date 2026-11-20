import { Stack } from 'expo-router';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

export default function RootLayout() {
  return (
    <Stack screenOptions={{
      contentStyle: { backgroundColor: '#F8F7F2' },
      headerStyle: { backgroundColor: '#F8F7F2' },
      headerTintColor: '#19382D',
      headerShadowVisible: false,
    }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
