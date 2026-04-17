import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { getAgoraEnvStatus } from "@/lib/agora/env"
import { CheckCircle2, XCircle, ExternalLink } from "lucide-react"

export async function AgoraSettingsCard() {
  const status = getAgoraEnvStatus()

  return (
    <Card className="col-span-2">
      <CardHeader>
        <div className="flex flex-wrap items-center gap-2">
          <CardTitle>Agora.io — Real-time calls</CardTitle>
          <Badge variant={status.ready ? "default" : "secondary"}>
            {status.ready ? "Ready" : "Incomplete"}
          </Badge>
        </div>
        <CardDescription>
          Voice and video tokens are issued by{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-xs">POST /api/agora/token</code> using
          your App ID and Primary Certificate (server-side only).
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex items-start gap-3 rounded-lg border bg-muted/30 p-4">
            {status.appIdConfigured ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden />
            ) : (
              <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden />
            )}
            <div className="space-y-1">
              <p className="font-medium leading-none">App ID</p>
              <p className="text-sm text-muted-foreground">
                {status.appIdConfigured && status.appIdPreview
                  ? `Detected: ${status.appIdPreview}`
                  : "Set AGORA_APP_ID (or NEXT_PUBLIC_AGORA_APP_ID) in your environment."}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-lg border bg-muted/30 p-4">
            {status.certificateConfigured ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden />
            ) : (
              <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden />
            )}
            <div className="space-y-1">
              <p className="font-medium leading-none">Primary certificate</p>
              <p className="text-sm text-muted-foreground">
                {status.certificateConfigured
                  ? "AGORA_APP_CERTIFICATE is set (value is never shown here)."
                  : "Set AGORA_APP_CERTIFICATE — never commit it or expose it to the browser."}
              </p>
            </div>
          </div>
        </div>

        <Separator />

        <div className="space-y-2 text-sm">
          <p className="font-medium">Token request (mobile / server)</p>
          <pre className="overflow-x-auto rounded-lg border bg-muted/50 p-3 text-xs leading-relaxed">
            {`POST /api/agora/token
Authorization: Bearer <Supabase access token>
Content-Type: application/json

{
  "channelName": "call_abc123",
  "uid": 123456,
  "role": "host",
  "callType": "video"
}`}
          </pre>
        </div>

        <a
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
          href="https://console.agora.io/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Open Agora Console
          <ExternalLink className="h-3.5 w-3.5" aria-hidden />
        </a>
      </CardContent>
    </Card>
  )
}
