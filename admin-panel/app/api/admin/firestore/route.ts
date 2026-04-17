import { NextResponse } from "next/server"

import { getFirebaseClientEnvStatus, getFirestoreAdminConnectionStatus } from "@/lib/firebase/env"

/**
 * GET /api/admin/firestore — JSON health for Firestore (Admin SDK + client env).
 */
export async function GET() {
  const client = getFirebaseClientEnvStatus()
  const admin = await getFirestoreAdminConnectionStatus()

  return NextResponse.json({
    firebaseClient: {
      ready: client.ready,
      projectId: client.projectIdPreview,
      apiKeyConfigured: client.apiKeyConfigured,
      projectIdConfigured: client.projectIdConfigured,
      appIdConfigured: client.appIdConfigured,
    },
    firestoreAdmin: {
      configured: admin.configured,
      ready: admin.ready,
      message: admin.message,
    },
  })
}
