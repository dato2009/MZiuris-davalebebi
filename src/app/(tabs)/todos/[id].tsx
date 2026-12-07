import { ActivityIndicator, StyleSheet, Text, View, TextInput, Switch, Button } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import { fetchTodo, updateTodo } from '../../../api/client';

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

  const client = useQueryClient();
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState('');
  const [completed, setCompleted] = useState(false);
  const mutation = useMutation({
    mutationFn: () => updateTodo(id, { title, completed }),
    onSuccess: (updated) => {
      client.setQueryData(['todo', id], updated);
      client.invalidateQueries({ queryKey: ['todos'] });
      setEditing(false);
    },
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
      {editing ? (
        <View style={styles.infoCard}>
          <Text style={styles.label}>Title</Text>
          <TextInput style={{ color: '#fff', borderWidth: 1, borderColor: '#777', padding: 10 }} value={title} onChangeText={setTitle} editable={!mutation.isPending} />
          <Text style={styles.label}>Completed</Text>
          <Switch value={completed} onValueChange={setCompleted} disabled={mutation.isPending} />
          {mutation.isError && <Text style={styles.text}>Could not save. Try again.</Text>}
          <Button title={mutation.isPending ? 'Saving...' : 'Save'} disabled={!title.trim() || mutation.isPending} onPress={() => mutation.mutate()} />
          <Text style={{ color: '#fff', textAlign: 'center', marginVertical: 10 }}>or</Text>
          <Button title="Cancel" disabled={mutation.isPending} onPress={() => setEditing(false)} />
        </View>
      ) : <Button title="Edit Todo" onPress={() => { mutation.reset(); setTitle(todo.title); setCompleted(todo.completed); setEditing(true); }} />}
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
