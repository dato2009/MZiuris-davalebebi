import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useAuth } from '../context/AuthContext';

export default function SignInScreen() {
  const { signIn } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const [busy, setBusy] = useState(false);
  async function handleSignIn() {
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      if (!(await signIn(username, password))) setError('Incorrect username or password');
    } catch {
      setError('Cannot connect to backend. Check the server.');
    } finally { setBusy(false); }
  }

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.card}>
        <Text style={styles.heading}>Welcome back</Text>
        <Text style={styles.subtitle}>Sign in to access your app</Text>
        <TextInput style={styles.input} placeholder="Username" placeholderTextColor="#999" value={username} onChangeText={setUsername} autoCapitalize="none" autoCorrect={false} accessibilityLabel="Username" />
        <TextInput style={styles.input} placeholder="Password" placeholderTextColor="#999" value={password} onChangeText={setPassword} secureTextEntry accessibilityLabel="Password" onSubmitEditing={handleSignIn} />
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <Pressable disabled={busy} onPress={handleSignIn} style={styles.button}><Text style={styles.buttonText}>{busy ? 'Signing in...' : 'Sign In'}</Text></Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#151515', justifyContent: 'center', padding: 24 },
  card: { backgroundColor: '#242424', borderRadius: 18, padding: 24 },
  heading: { color: '#fff', fontSize: 28, fontWeight: '700', marginBottom: 8 },
  subtitle: { color: '#bbb', fontSize: 15, marginBottom: 24 },
  input: { backgroundColor: '#333', color: '#fff', borderColor: '#444', borderWidth: 1, borderRadius: 10, padding: 14, marginBottom: 14 },
  error: { color: '#ff7777', marginBottom: 12 },
  button: { backgroundColor: '#b91c1c', borderRadius: 10, padding: 15, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  hint: { color: '#999', textAlign: 'center', marginTop: 20, fontSize: 12 },
});
