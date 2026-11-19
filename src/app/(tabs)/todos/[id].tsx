import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useQuery } from '@tanstack/react-query';

type Todo = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

async function fetchTodo(id: string): Promise<Todo> {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/todos/${id}`
  );

  if (!response.ok) {
    throw new Error('Failed to fetch todo');
  }

  return response.json();
}

export default function TodoDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const {
    data: todo,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['todo', id],
    queryFn: () => fetchTodo(id),
    enabled: Boolean(id),
  });

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#b91c1c" />
        <Text style={styles.text}>Loading todo...</Text>
      </View>
    );
  }

  if (isError || !todo) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Failed to load todo.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.id}>Todo #{todo.id}</Text>
      <Text style={styles.title}>{todo.title}</Text>

      <View style={styles.infoCard}>
        <Text style={styles.label}>User ID</Text>
        <Text style={styles.value}>{todo.userId}</Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.label}>Status</Text>
        <Text
          style={[
            styles.value,
            todo.completed ? styles.completed : styles.pending,
          ]}
        >
          {todo.completed ? 'Completed' : 'Not completed'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#171717',
    padding: 20,
  },
  center: {
    flex: 1,
    backgroundColor: '#171717',
    justifyContent: 'center',
    alignItems: 'center',
  },
  id: {
    color: '#aaa',
    fontSize: 14,
    marginBottom: 12,
  },
  title: {
    color: '#fff',
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 28,
    textTransform: 'capitalize',
  },
  infoCard: {
    backgroundColor: '#292929',
    borderRadius: 12,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#444',
  },
  label: {
    color: '#aaa',
    fontSize: 14,
    marginBottom: 8,
  },
  value: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
  },
  text: {
    color: '#fff',
    fontSize: 16,
    marginTop: 12,
  },
  completed: {
    color: '#4ade80',
  },
  pending: {
    color: '#facc15',
  },
});
