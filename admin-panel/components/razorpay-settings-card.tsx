"use client"

import { useEffect, useState } from "react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle2, XCircle, ExternalLink, Loader2 } from "lucide-react"

type RazorpayStatus = {
  keyIdConfigured: boolean
  keyIdPreview: string | null
  secretConfigured: boolean
  ready: boolean
}

export function RazorpaySettingsCard() {
  const [status, setStatus] = useState<RazorpayStatus | null>(null)
  const [loadError, setLoadError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const res = await fetch("/api/admin/integrations-status", { cache: "no-store" })
        const json = (await res.json()) as {
          data?: { razorpay: RazorpayStatus }
          error?: unknown
        }
        if (!res.ok || json.error) {
          throw new Error("Could not load integration status")
        }
        if (!cancelled && json.data?.razorpay) setStatus(json.data.razorpay)
      } catch {
        if (!cancelled) setLoadError("Failed to load status. Refresh the page.")
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <Card className="col-span-2">
      <CardHeader>
        <div className="flex flex-wrap items-center gap-2">
          <CardTitle>Razorpay — Payments</CardTitle>
          {status === null && !loadError ? (
            <Badge variant="secondary" className="gap-1">
              <Loader2 className="h-3 w-3 animate-spin" aria-hidden />
              Checking
            </Badge>
          ) : (
            <Badge variant={status?.ready ? "default" : "secondary"}>
              {loadError ? "Unknown" : status?.ready ? "Ready" : "Incomplete"}
            </Badge>
          )}
        </div>
        <CardDescription>
          Coin top-ups use Razorpay Orders. The Key Secret stays on the server; the Key ID is safe for
          client checkout.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {loadError && (
          <p className="text-sm text-destructive" role="alert">
            {loadError}
          </p>
        )}

        {status && !status.ready && (
          <div className="rounded-lg border border-amber-200 bg-amber-50/80 p-4 text-sm text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/20 dark:text-amber-100">
            <p className="font-medium">Finish setup</p>
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-muted-foreground dark:text-amber-200/90">
              <li>
                In{" "}
                <a
                  className="font-medium text-foreground underline underline-offset-2"
                  href="https://dashboard.razorpay.com/app/keys"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Razorpay → API Keys
                </a>
                , copy the Key ID and generate / copy the Key Secret.
              </li>
              <li>
                Add to <code className="rounded bg-muted px-1 py-0.5 text-xs">admin-panel/.env.local</code>{" "}
                (or repo root <code className="rounded bg-muted px-1 py-0.5 text-xs">.env.local</code>):
              </li>
            </ol>
            <pre className="mt-3 overflow-x-auto rounded-md border bg-background p-3 text-xs text-foreground">
              {`RAZORPAY_KEY_ID=rzp_test_xxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxx`}
            </pre>
            <p className="mt-2 text-muted-foreground dark:text-amber-200/80">
              Restart <code className="rounded bg-muted px-1 py-0.5 text-xs">npm run dev</code> after
              saving. Never commit secrets.
            </p>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex items-start gap-3 rounded-lg border bg-muted/30 p-4">
            {status?.keyIdConfigured ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden />
            ) : (
              <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden />
            )}
            <div className="space-y-1">
              <p className="font-medium leading-none">Key ID</p>
              <p className="text-sm text-muted-foreground">
                {status?.keyIdConfigured && status.keyIdPreview
                  ? `Detected: ${status.keyIdPreview}`
                  : "Set RAZORPAY_KEY_ID (or NEXT_PUBLIC_RAZORPAY_KEY_ID)."}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-lg border bg-muted/30 p-4">
            {status?.secretConfigured ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden />
            ) : (
              <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden />
            )}
            <div className="space-y-1">
              <p className="font-medium leading-none">Key secret</p>
              <p className="text-sm text-muted-foreground">
                {status?.secretConfigured
                  ? "RAZORPAY_KEY_SECRET is set (never shown here)."
                  : "Set RAZORPAY_KEY_SECRET — server-only."}
              </p>
            </div>
          </div>
        </div>

        <Separator />

        <div className="space-y-2 text-sm">
          <p className="font-medium">Create order</p>
          <pre className="overflow-x-auto rounded-lg border bg-muted/50 p-3 text-xs leading-relaxed">
            {`POST /api/razorpay/order
Authorization: Bearer <Supabase access token>
Content-Type: application/json

{
  "amountPaise": 10000,
  "currency": "INR",
  "receipt": "optional_max_40_chars"
}`}
          </pre>
        </div>

        <div className="space-y-2 text-sm">
          <p className="font-medium">Verify payment (after checkout success)</p>
          <pre className="overflow-x-auto rounded-lg border bg-muted/50 p-3 text-xs leading-relaxed">
            {`POST /api/razorpay/verify
Authorization: Bearer <Supabase access token>
Content-Type: application/json

{
  "razorpay_order_id": "order_xxx",
  "razorpay_payment_id": "pay_xxx",
  "razorpay_signature": "signature_from_checkout"
}`}
          </pre>
        </div>

        <a
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
          href="https://dashboard.razorpay.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Open Razorpay Dashboard
          <ExternalLink className="h-3.5 w-3.5" aria-hidden />
        </a>
      </CardContent>
    </Card>
  )
}
