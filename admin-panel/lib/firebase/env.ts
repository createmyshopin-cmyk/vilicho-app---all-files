import { getAdminDb } from "./admin"

/**
 * Whether the browser Firebase client has enough env to initialize (see `client.ts`).
 * Web SDK needs at least apiKey, projectId, and appId.
 */
export function getFirebaseClientEnvStatus(): {
  ready: boolean
  apiKeyConfigured: boolean
  projectIdConfigured: boolean
  appIdConfigured: boolean
  projectIdPreview: string | null
} {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY?.trim()
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID?.trim()
  const appId = process.env.NEXT_PUBLIC_FIREBASE_APP_ID?.trim()
  return {
    ready: Boolean(apiKey && projectId && appId),
    apiKeyConfigured: Boolean(apiKey),
    projectIdConfigured: Boolean(projectId),
    appIdConfigured: Boolean(appId),
    projectIdPreview: projectId ?? null,
  }
}

/**
 * Verifies Admin SDK can talk to Firestore (uses `FIREBASE_SERVICE_ACCOUNT`).
 */
export async function getFirestoreAdminConnectionStatus(): Promise<{
  configured: boolean
  ready: boolean
  message: string
}> {
  const db = getAdminDb()
  if (!db) {
    return {
      configured: false,
      ready: false,
      message: "Add FIREBASE_SERVICE_ACCOUNT (service account JSON) to .env",
    }
  }
  try {
    await db.collection("users").limit(1).get()
    return {
      configured: true,
      ready: true,
      message: "Connected",
    }
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Firestore request failed"
    return {
      configured: true,
      ready: false,
      message: msg,
    }
  }
}
