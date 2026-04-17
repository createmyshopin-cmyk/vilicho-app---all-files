import { Badge } from "@/components/ui/badge"
import { getAgoraEnvStatus } from "@/lib/agora/env"
import { getRazorpayEnvStatus } from "@/lib/razorpay/env"
import {
  getFirebaseClientEnvStatus,
  getFirestoreAdminConnectionStatus,
} from "@/lib/firebase/env"
import { CheckCircle2, AlertTriangle } from "lucide-react"

/**
 * Server-rendered snapshot of env-based integration health.
 */
export async function IntegrationHealthStrip() {
  const agora = getAgoraEnvStatus()
  const razorpay = getRazorpayEnvStatus()
  const firebaseClient = getFirebaseClientEnvStatus()
  const firestoreAdmin = await getFirestoreAdminConnectionStatus()

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-lg border bg-muted/20 px-4 py-3 text-sm">
      <span className="font-medium text-muted-foreground">Integrations</span>
      <Badge variant={agora.ready ? "default" : "secondary"} className="gap-1.5 font-normal">
        {agora.ready ? (
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
        ) : (
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden />
        )}
        Agora {agora.ready ? "ready" : "incomplete"}
      </Badge>
      <Badge variant={razorpay.ready ? "default" : "secondary"} className="gap-1.5 font-normal">
        {razorpay.ready ? (
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
        ) : (
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden />
        )}
        Razorpay {razorpay.ready ? "ready" : "incomplete"}
      </Badge>
      <Badge
        variant={firebaseClient.ready ? "default" : "secondary"}
        className="gap-1.5 font-normal"
        title="Browser / Next.js client SDK (NEXT_PUBLIC_FIREBASE_*)"
      >
        {firebaseClient.ready ? (
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
        ) : (
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden />
        )}
        Firebase client {firebaseClient.ready ? "ready" : "incomplete"}
      </Badge>
      <Badge
        variant={firestoreAdmin.ready ? "default" : "secondary"}
        className="gap-1.5 max-w-[220px] truncate font-normal"
        title={firestoreAdmin.message}
      >
        {firestoreAdmin.ready ? (
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden />
        ) : (
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden />
        )}
        Firestore {firestoreAdmin.ready ? "connected" : firestoreAdmin.configured ? "error" : "not configured"}
      </Badge>
      <span className="text-muted-foreground text-xs sm:ml-auto">
        Mobile app: set <code className="rounded bg-muted px-1 py-0.5">EXPO_PUBLIC_API_BASE_URL</code> to this
        server&apos;s URL (e.g. LAN IP for a physical device).
      </span>
    </div>
  )
}
