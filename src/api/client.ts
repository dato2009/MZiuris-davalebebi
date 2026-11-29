import Constants from 'expo-constants';
import { Platform } from 'react-native';
import type { Todo } from '../components/TodoCard';
const host = Constants.expoConfig?.hostUri?.split(':')[0];
const base = process.env.EXPO_PUBLIC_API_URL || `http://${Platform.OS === 'web' ? 'localhost' : host || (Platform.OS === 'android' ? '10.0.2.2' : 'localhost')}:3000/api`;
export async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${base}${path}`, { ...options, headers: { 'Content-Type': 'application/json', ...options?.headers } });
  if (!response.ok) throw new Error(`API error: ${response.status}`);
  return response.json();
}
export const fetchTodos = () => request<Todo[]>('/todos');
export const fetchTodo = (id: string) => request<Todo>(`/todos/${id}`);
export const updateTodo = (id: string, data: Pick<Todo, 'title' | 'completed'>) => request<Todo>(`/todos/${id}`, { method: 'PATCH', body: JSON.stringify(data) });
