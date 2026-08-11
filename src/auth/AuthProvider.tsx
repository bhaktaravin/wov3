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
  login: (email: string, password: string) => AuthResult;
  signup: (name: string, email: string, password: string) => AuthResult;
  logout: () => void;
}

// Demo-mode only: accounts live in this browser's localStorage, not a real
// backend. Good enough to demo login/logout/profile; swap for Shopify
// Customer Accounts (or a real auth provider) once credentials are in place.
const ACCOUNTS_KEY = 'wov3-demo-accounts';
const SESSION_KEY = 'wov3-demo-session';

const AuthContext = createContext<AuthContextValue | null>(null);

function loadAccounts(): StoredAccount[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    return raw ? (JSON.parse(raw) as StoredAccount[]) : [];
  } catch {
    return [];
  }
}

function saveAccounts(accounts: StoredAccount[]): void {
  try {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch {
    // Storage unavailable (private mode, quota) — demo session just won't persist.
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const email = localStorage.getItem(SESSION_KEY);
      if (email) {
        const account = loadAccounts().find((a) => a.email === email);
        if (account) setUser({ name: account.name, email: account.email });
      }
    } catch {
      // ignore
    }
    setReady(true);
  }, []);

  const login = useCallback((email: string, password: string): AuthResult => {
    const normalized = email.trim().toLowerCase();
    const account = loadAccounts().find((a) => a.email === normalized);
    if (!account || account.password !== password) {
      return { ok: false, error: 'Email or password is incorrect.' };
    }
    setUser({ name: account.name, email: account.email });
    try {
      localStorage.setItem(SESSION_KEY, account.email);
    } catch {
      // ignore
    }
    return { ok: true };
  }, []);

  const signup = useCallback((name: string, email: string, password: string): AuthResult => {
    const normalized = email.trim().toLowerCase();
    if (!normalized || !password || !name.trim()) {
      return { ok: false, error: 'Fill in your name, email, and password.' };
    }
    const accounts = loadAccounts();
    if (accounts.some((a) => a.email === normalized)) {
      return { ok: false, error: 'An account with that email already exists — try logging in.' };
    }
    const account: StoredAccount = { name: name.trim(), email: normalized, password };
    saveAccounts([...accounts, account]);
    setUser({ name: account.name, email: account.email });
    try {
      localStorage.setItem(SESSION_KEY, account.email);
    } catch {
      // ignore
    }
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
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
