import { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { theme } from '../theme/theme';
import { useAuth } from '../auth/AuthContext';

function Field({
  label,
  value,
  onChangeText,
  secureTextEntry,
  autoCapitalize = 'none',
}: {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  secureTextEntry?: boolean;
  autoCapitalize?: 'none' | 'words';
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        autoCapitalize={autoCapitalize}
        autoCorrect={false}
      />
    </View>
  );
}

function AuthForm() {
  const { login, signup } = useAuth();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = async () => {
    setError('');
    const result = mode === 'login' ? await login(email, password) : await signup(name, email, password);
    if (!result.ok) setError(result.error ?? 'Something went wrong.');
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.eyebrow}>ACCOUNT</Text>
      <Text style={styles.title}>{mode === 'login' ? 'Welcome back' : 'Create your account'}</Text>
      <Text style={styles.sub}>
        {mode === 'login'
          ? 'Log in to see your profile.'
          : 'Demo account only — stored on this device, no real payment required.'}
      </Text>

      {mode === 'signup' && (
        <Field label="Name" value={name} onChangeText={setName} autoCapitalize="words" />
      )}
      <Field label="Email" value={email} onChangeText={setEmail} />
      <Field label="Password" value={password} onChangeText={setPassword} secureTextEntry />
      {!!error && <Text style={styles.error}>{error}</Text>}

      <TouchableOpacity style={styles.primaryBtn} onPress={submit}>
        <Text style={styles.primaryBtnText}>{mode === 'login' ? 'Log in' : 'Create account'}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError(''); }}>
        <Text style={styles.switchModeText}>
          {mode === 'login' ? "New here? Create an account" : 'Already have an account? Log in'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

function Profile() {
  const { user, logout } = useAuth();
  if (!user) return null;

  return (
    <View style={styles.screen}>
      <Text style={styles.eyebrow}>ACCOUNT</Text>
      <Text style={styles.title}>Hi, {user.name.split(' ')[0]}</Text>
      <Text style={styles.sub}>{user.email}</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>📱 You're in the app</Text>
        <Text style={styles.cardBody}>
          Order history connects once this app talks to a real Shopify account. For now this is a
          demo profile stored on your device.
        </Text>
      </View>

      <TouchableOpacity style={styles.ghostBtn} onPress={logout}>
        <Text style={styles.ghostBtnText}>Log out</Text>
      </TouchableOpacity>
    </View>
  );
}

export function AccountScreen() {
  const { user, ready } = useAuth();
  if (!ready) return <View style={styles.screen} />;
  return user ? <Profile /> : <AuthForm />;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.bg, padding: theme.spacing(5), paddingTop: theme.spacing(8), gap: theme.spacing(3) },
  eyebrow: { fontSize: 12, fontWeight: '600', letterSpacing: 1.5, color: theme.colors.fgMute },
  title: { fontSize: 28, fontWeight: '700', letterSpacing: -0.4, color: theme.colors.fg },
  sub: { fontSize: 15, color: theme.colors.fgMute, marginBottom: theme.spacing(2) },
  field: { gap: theme.spacing(1) },
  fieldLabel: { fontSize: 12, fontWeight: '600', letterSpacing: 0.6, color: theme.colors.fgMute },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    paddingHorizontal: theme.spacing(3),
    paddingVertical: theme.spacing(3),
    fontSize: 15,
    color: theme.colors.fg,
    backgroundColor: theme.colors.card,
  },
  error: { color: theme.colors.danger, fontSize: 13 },
  primaryBtn: {
    backgroundColor: theme.colors.accent,
    paddingVertical: 14,
    borderRadius: theme.radius.pill,
    alignItems: 'center',
    marginTop: theme.spacing(2),
  },
  primaryBtnText: { color: '#fff', fontWeight: '600', fontSize: 15 },
  switchModeText: { color: theme.colors.accent, fontSize: 14, textAlign: 'center' },
  ghostBtn: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingVertical: 14,
    borderRadius: theme.radius.pill,
    alignItems: 'center',
  },
  ghostBtnText: { color: theme.colors.fg, fontWeight: '600', fontSize: 15 },
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing(4),
    gap: theme.spacing(2),
  },
  cardTitle: { fontWeight: '700', fontSize: 15, color: theme.colors.fg },
  cardBody: { fontSize: 14, lineHeight: 20, color: theme.colors.fgMute },
});
