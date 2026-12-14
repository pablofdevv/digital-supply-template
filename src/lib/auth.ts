export interface SessionUser {
  name: string;
  email: string;
  demo: boolean;
}

const SESSION_KEY = 'ds-session-v2';

export const firebaseConfigured = (): boolean =>
  Boolean(import.meta.env.PUBLIC_FIREBASE_API_KEY && import.meta.env.PUBLIC_FIREBASE_PROJECT_ID);

export const getSession = (): SessionUser | null => {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as SessionUser) : null;
  } catch {
    return null;
  }
};

export const setSession = (user: SessionUser | null) => {
  if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  else localStorage.removeItem(SESSION_KEY);
};

export const signInDemo = (): SessionUser => {
  const user = { name: 'Demo User', email: 'demo@example.com', demo: true };
  setSession(user);
  return user;
};

/** Google sign-in. Firebase is loaded on demand so the template needs no keys to run. */
export const signInWithGoogle = async (): Promise<SessionUser> => {
  const { initializeApp } = await import('firebase/app');
  const { getAuth, GoogleAuthProvider, signInWithPopup } = await import('firebase/auth');
  const app = initializeApp({
    apiKey: import.meta.env.PUBLIC_FIREBASE_API_KEY,
    authDomain: import.meta.env.PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.PUBLIC_FIREBASE_PROJECT_ID,
    appId: import.meta.env.PUBLIC_FIREBASE_APP_ID,
  });
  const { user } = await signInWithPopup(getAuth(app), new GoogleAuthProvider());
  const session = { name: user.displayName ?? 'User', email: user.email ?? '', demo: false };
  setSession(session);
  return session;
};
