import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export interface AuthUser {
  name: string;
  email: string;
}

interface StoredAccount extends AuthUser {
  password: string;
}

interface AuthResult {
  ok: boolean;
  error?: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  ready: boolean;
  login: (email: string, password: string) => Promise<AuthResult>;
  signup: (name: string, email: string, password: string) => Promise<AuthResult>;
  logout: () => Promise<void>;
}

// Demo-mode only, same as the web app's AuthProvider: accounts live in this
// device's AsyncStorage, not a real backend. Swap for the shared account API
// once one exists — same server the web app will use for real accounts.
const ACCOUNTS_KEY = 'wov3-demo-accounts';
const SESSION_KEY = 'wov3-demo-session';

const AuthContext = createContext<AuthContextValue | null>(null);

async function loadAccounts(): Promise<StoredAccount[]> {
  try {
    const raw = await AsyncStorage.getItem(ACCOUNTS_KEY);
    return raw ? (JSON.parse(raw) as StoredAccount[]) : [];
  } catch {
    return [];
  }
}

async function saveAccounts(accounts: StoredAccount[]): Promise<void> {
  try {
    await AsyncStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch {
    // ignore
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const email = await AsyncStorage.getItem(SESSION_KEY);
        if (email) {
          const account = (await loadAccounts()).find((a) => a.email === email);
          if (account) setUser({ name: account.name, email: account.email });
        }
      } catch {
        // ignore
      }
      setReady(true);
    })();
  }, []);

  const login = useCallback(async (email: string, password: string): Promise<AuthResult> => {
    const normalized = email.trim().toLowerCase();
    const account = (await loadAccounts()).find((a) => a.email === normalized);
    if (!account || account.password !== password) {
      return { ok: false, error: 'Email or password is incorrect.' };
    }
    setUser({ name: account.name, email: account.email });
    await AsyncStorage.setItem(SESSION_KEY, account.email);
    return { ok: true };
  }, []);

  const signup = useCallback(
    async (name: string, email: string, password: string): Promise<AuthResult> => {
      const normalized = email.trim().toLowerCase();
      if (!normalized || !password || !name.trim()) {
        return { ok: false, error: 'Fill in your name, email, and password.' };
      }
      const accounts = await loadAccounts();
      if (accounts.some((a) => a.email === normalized)) {
        return { ok: false, error: 'An account with that email already exists — try logging in.' };
      }
      const account: StoredAccount = { name: name.trim(), email: normalized, password };
      await saveAccounts([...accounts, account]);
      setUser({ name: account.name, email: account.email });
      await AsyncStorage.setItem(SESSION_KEY, account.email);
      return { ok: true };
    },
    []
  );

  const logout = useCallback(async () => {
    setUser(null);
    await AsyncStorage.removeItem(SESSION_KEY);
  }, []);

  const value = useMemo(
    () => ({ user, ready, login, signup, logout }),
    [user, ready, login, signup, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
