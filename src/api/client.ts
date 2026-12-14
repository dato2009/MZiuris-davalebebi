
import { AxiosError, create } from 'axios';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

const host = Constants.expoConfig?.hostUri?.split(':')[0];

const baseURL =
  process.env.EXPO_PUBLIC_API_URL ||
  `http://${Platform.OS === 'web' ? 'localhost' : host || '10.0.2.2'}:3000/api`;

const api = create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

let authToken: string | null = null;
let onUnauthorized: (() => void) | null = null;

export function setAuthToken(token: string | null) {
  authToken = token;
}

export function setUnauthorizedHandler(handler: (() => void) | null) {
  onUnauthorized = handler;
}

api.interceptors.request.use((config) => {
  if (config.url !== '/sign-in' && authToken) {
    config.headers.set('Authorization', authToken);
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (
      error instanceof AxiosError &&
      error.response?.status === 401 &&
      error.config?.url !== '/sign-in'
    ) {
      onUnauthorized?.();
    }

    return Promise.reject(error);
  }
);

type RequestOptions = {
  method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
  body?: string;
};

export async function request<T>(
  path: string,
  options: RequestOptions = {}
): Promise<T> {
  try {
    const response = await api.request<T>({
      url: path,
      method: options.method ?? 'GET',
      data: options.body ? JSON.parse(options.body) : undefined,
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      const status = error.response?.status;
      if (status) throw new Error(`API error: ${status}`);
    }
    throw error;
  }
}

export type Todo = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

export async function fetchTodos(): Promise<Todo[]> {
  const response = await api.get<Todo[]>('/todos');
  return response.data;
}

export async function fetchTodo(id: string): Promise<Todo> {
  const response = await api.get<Todo>(`/todos/${encodeURIComponent(id)}`);
  return response.data;
}

export async function updateTodo(
  id: string,
  updates: Pick<Todo, 'title' | 'completed'>
): Promise<Todo> {
  const response = await api.patch<Todo>(
    `/todos/${encodeURIComponent(id)}`,
    updates
  );
  return response.data;
}

export default api;
