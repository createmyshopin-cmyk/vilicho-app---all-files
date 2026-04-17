import { type FirebaseApp, getApps, initializeApp, getApp } from "firebase/app"
import { getAuth, type Auth } from "firebase/auth"
import { getFirestore, type Firestore } from "firebase/firestore"

function buildConfig() {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY?.trim()
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID?.trim()
  const appId = process.env.NEXT_PUBLIC_FIREBASE_APP_ID?.trim()
  if (!apiKey || !projectId || !appId) return null

  const authDomain =
    process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN?.trim() || `${projectId}.firebaseapp.com`
  const storageBucket =
    process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET?.trim() ||
    `${projectId}.appspot.com`

  return {
    apiKey,
    authDomain,
    projectId,
    storageBucket,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID?.trim(),
    appId,
    measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID?.trim(),
  }
}

let cachedApp: FirebaseApp | null = null

/** Returns null if `NEXT_PUBLIC_FIREBASE_*` is incomplete — avoids initializing with invalid config. */
export function getFirebaseApp(): FirebaseApp | null {
  if (cachedApp) return cachedApp
  const config = buildConfig()
  if (!config) return null
  cachedApp = getApps().length > 0 ? getApp() : initializeApp(config)
  return cachedApp
}

export function getClientAuth(): Auth | null {
  const app = getFirebaseApp()
  if (!app) return null
  return getAuth(app)
}

export function getClientFirestore(): Firestore | null {
  const app = getFirebaseApp()
  if (!app) return null
  return getFirestore(app)
}

export default getFirebaseApp
