import * as fs from "fs"
import * as path from "path"

import * as admin from "firebase-admin"

function loadServiceAccountJson(): Record<string, unknown> | null {
  const filePath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH?.trim()
  if (filePath) {
    try {
      const resolved = path.isAbsolute(filePath)
        ? filePath
        : path.join(process.cwd(), filePath)
      const raw = fs.readFileSync(resolved, "utf8")
      return JSON.parse(raw) as Record<string, unknown>
    } catch (error) {
      console.error("Firebase: could not read FIREBASE_SERVICE_ACCOUNT_PATH", error)
      return null
    }
  }

  const inline = process.env.FIREBASE_SERVICE_ACCOUNT?.trim()
  if (!inline) return null
  try {
    return JSON.parse(inline) as Record<string, unknown>
  } catch {
    console.error("Firebase: FIREBASE_SERVICE_ACCOUNT is not valid JSON")
    return null
  }
}

/**
 * Initializes Firebase Admin when credentials are set:
 * - `FIREBASE_SERVICE_ACCOUNT_PATH` — path to the downloaded service account JSON, or
 * - `FIREBASE_SERVICE_ACCOUNT` — same JSON as a single line.
 */
function ensureFirebaseAdmin(): boolean {
  if (admin.apps.length > 0) return true
  const json = loadServiceAccountJson()
  if (!json) return false
  try {
    admin.initializeApp({
      credential: admin.credential.cert(json as admin.ServiceAccount),
    })
    return true
  } catch (error) {
    console.error("Firebase admin initialization error", error)
    return false
  }
}

export function getAdminAuth(): admin.auth.Auth | null {
  if (!ensureFirebaseAdmin()) return null
  return admin.auth()
}

export function getAdminDb(): admin.firestore.Firestore | null {
  if (!ensureFirebaseAdmin()) return null
  return admin.firestore()
}

export default admin
