import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useAuth } from '../auth/AuthProvider';

type NavFn = (id: string) => void;

function MobileAppTeaser() {
  return (
    <div className="contact-block contact-block-partner">
      <h4>📱 Wov3 app — coming soon</h4>
      <p>
        We're building a Wov3 mobile app so you can track orders, revisit your foot scan, and reorder
        custom insoles from your phone. Stay logged in here and we'll let you know the moment it lands.
      </p>
    </div>
  );
}

export function LoginPage({ onNavigate }: { onNavigate: NavFn }) {
  const { user, login, signup } = useAuth();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const set = (k: keyof typeof form) => (e: ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    const result =
      mode === 'login'
        ? login(form.email, form.password)
        : signup(form.name, form.email, form.password);
    if (!result.ok) {
      setError(result.error ?? 'Something went wrong.');
      return;
    }
    onNavigate('account');
  };

  if (user) {
    return (
      <main className="page-enter" data-screen-label="Account">
        <section className="container page-head">
          <div className="page-head-eyebrow reveal">Account</div>
          <h1 className="page-head-title reveal" data-delay="1">
            You're already <em>logged in.</em>
          </h1>
          <p className="page-head-sub reveal" data-delay="2">
            Signed in as {user.name} ({user.email}).
          </p>
          <div className="hero-ctas reveal" data-delay="2">
            <button type="button" className="btn-primary" onClick={() => onNavigate('account')}>
              Go to your profile <span aria-hidden="true">→</span>
            </button>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="page-enter" data-screen-label="Login">
      <section className="container page-head">
        <div className="page-head-eyebrow reveal">Account</div>
        <h1 className="page-head-title reveal" data-delay="1">
          {mode === 'login' ? 'Welcome back.' : <>Create your <em>account.</em></>}
        </h1>
        <p className="page-head-sub reveal" data-delay="2">
          {mode === 'login'
            ? 'Log in to see your profile and get ready for the Wov3 app.'
            : 'Demo account only — this runs in your browser, no real payment or Shopify account required.'}
        </p>
      </section>

      <section className="container" style={{ maxWidth: 440 }}>
        <form className="form reveal" onSubmit={submit} noValidate>
          {mode === 'signup' && (
            <div className="field">
              <label htmlFor="name">Name</label>
              <input id="name" type="text" value={form.name} onChange={set('name')} placeholder="Lina van Berg" />
            </div>
          )}
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" value={form.email} onChange={set('email')} placeholder="you@studio.com" />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" value={form.password} onChange={set('password')} placeholder="••••••••" />
            <div className="err">{error || ' '}</div>
          </div>
          <button className="btn-primary" type="submit" style={{ alignSelf: 'start' }}>
            {mode === 'login' ? 'Log in' : 'Create account'} <span aria-hidden="true">→</span>
          </button>
        </form>

        <p style={{ marginTop: 20 }}>
          {mode === 'login' ? (
            <>
              New here?{' '}
              <button type="button" className="link-btn" onClick={() => { setMode('signup'); setError(''); }}>
                Create an account
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button type="button" className="link-btn" onClick={() => { setMode('login'); setError(''); }}>
                Log in
              </button>
            </>
          )}
        </p>
      </section>
    </main>
  );
}

export function ProfilePage({ onNavigate }: { onNavigate: NavFn }) {
  const { user, logout } = useAuth();

  if (!user) {
    return (
      <main className="page-enter" data-screen-label="Account">
        <section className="container page-head">
          <div className="page-head-eyebrow reveal">Account</div>
          <h1 className="page-head-title reveal" data-delay="1">
            You're not <em>logged in.</em>
          </h1>
          <p className="page-head-sub reveal" data-delay="2">
            Log in or create a demo account to see your profile.
          </p>
          <div className="hero-ctas reveal" data-delay="2">
            <button type="button" className="btn-primary" onClick={() => onNavigate('login')}>
              Log in <span aria-hidden="true">→</span>
            </button>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="page-enter" data-screen-label="Account">
      <section className="container page-head">
        <div className="page-head-eyebrow reveal">Account</div>
        <h1 className="page-head-title reveal" data-delay="1">
          Hi, <em>{user.name.split(' ')[0]}.</em>
        </h1>
        <p className="page-head-sub reveal" data-delay="2">{user.email}</p>
      </section>

      <section className="container contact-grid">
        <div className="contact-info reveal">
          <div className="contact-block">
            <h4>Name</h4>
            <p>{user.name}</p>
          </div>
          <div className="contact-block">
            <h4>Email</h4>
            <p>{user.email}</p>
          </div>
          <MobileAppTeaser />
        </div>
        <div className="reveal" data-delay="1">
          <div className="contact-block contact-block-cta">
            <h4>Orders &amp; fittings</h4>
            <p>Order history connects once this storefront is live on Shopify. For now, book a fitting or browse the shop.</p>
            <button className="btn-primary contact-calendly-btn" onClick={() => onNavigate('shop')}>
              Browse the shop <span aria-hidden="true">→</span>
            </button>
          </div>
          <div className="contact-block" style={{ marginTop: 18 }}>
            <button type="button" className="btn-ghost" onClick={logout}>
              Log out
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
