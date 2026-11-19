import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useAuth } from '../context/AuthContext';

export default function SignInScreen() {
  const { signIn } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleSignIn() {
    if (!signIn(username, password)) {
      setError('Incorrect username or password');
    } else {
      setError('');
    }
  }

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.card}>
        <Text style={styles.heading}>Welcome back</Text>
        <Text style={styles.subtitle}>Sign in to access your app</Text>
        <TextInput style={styles.input} placeholder="Username" placeholderTextColor="#999" value={username} onChangeText={setUsername} autoCapitalize="none" autoCorrect={false} accessibilityLabel="Username" />
        <TextInput style={styles.input} placeholder="Password" placeholderTextColor="#999" value={password} onChangeText={setPassword} secureTextEntry accessibilityLabel="Password" onSubmitEditing={handleSignIn} />
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <Pressable onPress={handleSignIn} style={styles.button}><Text style={styles.buttonText}>Sign In</Text></Pressable>
        <Text style={styles.hint}>Demo credentials: admin / 1234</Text>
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
