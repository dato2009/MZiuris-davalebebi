import { Stack } from 'expo-router';

export default function TodosStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#202020' },
        headerTintColor: '#fff',
        contentStyle: { backgroundColor: '#171717' },
      }}
    >
      <Stack.Screen
        name="index"
        options={{ title: 'Todo List' }}
      />
      <Stack.Screen
        name="[id]"
        options={{ title: 'Todo Details' }}
      />
    </Stack>
  );
}
