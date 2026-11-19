import { Tabs } from 'expo-router';
import { Pressable, Text } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { SymbolView } from 'expo-symbols';

export default function TabsLayout() {
  const { signOut } = useAuth();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#b91c1c',
        tabBarInactiveTintColor: '#888',
        tabBarStyle: {
          backgroundColor: '#202020',
          borderTopColor: '#383838',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          headerShown: true,
          headerStyle: { backgroundColor: '#202020' },
          headerTintColor: '#fff',
          headerRight: () => (
            <Pressable onPress={signOut} style={{ paddingHorizontal: 16, paddingVertical: 8 }}>
              <Text style={{ color: '#fff', fontWeight: '600' }}>Sign Out</Text>
            </Pressable>
          ),
          tabBarIcon: ({ color, size }) => (
            <SymbolView
              name={{ ios: 'house.fill', android: 'home', web: 'home' }}
              tintColor={color}
              size={size}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color, size }) => (
            <SymbolView
              name={{ ios: 'safari.fill', android: 'explore', web: 'explore' }}
              tintColor={color}
              size={size}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="todos"
        options={{
          title: 'Todos',
          tabBarIcon: ({ color, size }) => (
            <SymbolView
              name={{ ios: 'checklist', android: 'list', web: 'list' }}
              tintColor={color}
              size={size}
            />
          ),
        }}
      />
    </Tabs>
  );
}
