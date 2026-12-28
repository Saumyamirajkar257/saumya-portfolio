"use client";
import { useEffect, useState } from "react";
import {
  signInWithEmailAndPassword,
  browserSessionPersistence,
  setPersistence,
  onAuthStateChanged,
  sendEmailVerification,
  signOut,
  type User,
} from "firebase/auth";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { email } from "@/lib/profile";
export async function audit(action: string, group: string) {
  if (db) await addDoc(collection(db, "audit"), { at: serverTimestamp(), action, group });
}
export default function Owner({ children }: { children: React.ReactNode }) {
  const [user, set] = useState<User | null>(null);
  const [notice, status] = useState("");
  useEffect(() => {
    if (!auth) return;
    return onAuthStateChanged(auth, (u) => set(u?.email === email ? u : null));
  }, []);
  if (!auth || !db)
    return (
      <section className="wrap section">
        <h1>Owner sign-in</h1>
        <p>The private workspace is unavailable.</p>
      </section>
    );
  if (user?.emailVerified)
    return (
      <>
        <div className="wrap row">
          <a href="/admin">Owner workspace</a>
          <button onClick={() => signOut(auth!)}>Sign out</button>
        </div>
        {children}
      </>
    );
  async function login(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const password = new FormData(e.currentTarget).get("password");
    status("Signing in…");
    try {
      await setPersistence(auth!, browserSessionPersistence);
      const result = await signInWithEmailAndPassword(auth!, email, String(password));
      status("");
      if (result.user.emailVerified) await audit("login", "workspace");
    } catch {
      status("Sign-in failed. Check your credentials or try again later.");
    }
  }
  return (
    <section className="wrap section owner">
      <h1>Owner sign-in</h1>
      {user ? (
        <>
          <p>Verify the owner email and sign in again to continue.</p>
          <button
            onClick={async () => {
              try {
                await sendEmailVerification(user);
                status("Verification sent.");
              } catch {
                status("Could not send verification.");
              }
            }}
          >
            Send verification email
          </button>
          <button onClick={() => signOut(auth!)}>Sign out</button>
        </>
      ) : (
        <form onSubmit={login}>
          <label>
            Email
            <input readOnly type="email" autoComplete="username" value={email} />
          </label>
          <label>
            Password
            <input required autoComplete="current-password" name="password" type="password" />
          </label>
          <button className="button">Sign in</button>
        </form>
      )}
      <p role="status">{notice}</p>
    </section>
  );
}
