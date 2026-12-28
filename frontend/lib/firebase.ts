import { getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
const config = {
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
};
const app =
  typeof window !== "undefined" &&
  config.projectId &&
  config.appId &&
  config.apiKey &&
  config.authDomain
    ? getApps()[0] || initializeApp(config)
    : null;
export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;
