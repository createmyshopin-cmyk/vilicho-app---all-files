import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { AgoraUsageConsoleEmbed } from "@/components/agora-usage-console-embed"
import { cn } from "@/lib/utils"
import { getAgoraEnvStatus } from "@/lib/agora/env"
import { Activity, CheckCircle2, ExternalLink, XCircle } from "lucide-react"
import Link from "next/link"

const AGORA_USAGE_URL = "https://console.agora.io/usage"

export default async function AgoraUsagePage() {
  const status = getAgoraEnvStatus()

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Agora.io — Usage</h2>
          <p className="text-sm text-muted-foreground mt-1 max-w-2xl">
            Real-time usage (minutes, concurrency, project totals) is shown in Agora Console at{" "}
            <span className="font-mono text-xs">/usage</span> after you sign in. This page embeds that view when
            allowed and shows your token service status below.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <a
            href={AGORA_USAGE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "default" }), "gap-2")}
          >
            Open real-time usage
            <ExternalLink className="h-4 w-4" aria-hidden />
          </a>
          <a
            href="https://console.agora.io/"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "outline" }), "gap-2")}
          >
            Console home
            <ExternalLink className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex flex-wrap items-center gap-2">
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-muted-foreground" aria-hidden />
                Token service status
              </CardTitle>
              <Badge variant={status.ready ? "default" : "secondary"}>
                {status.ready ? "Ready" : "Incomplete"}
              </Badge>
            </div>
            <CardDescription>
              Usage in Agora&apos;s dashboard applies to channels joined with tokens from this project. Ensure
              env vars match the project you monitor in Console.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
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
                      : "Set AGORA_APP_ID in environment."}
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
                  <p className="font-medium leading-none">Certificate</p>
                  <p className="text-sm text-muted-foreground">
                    {status.certificateConfigured
                      ? "AGORA_APP_CERTIFICATE is set."
                      : "Required for production token signing."}
                  </p>
                </div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Full credential help:{" "}
              <Link href="/settings" className="font-medium text-primary underline-offset-4 hover:underline">
                Settings
              </Link>
              .
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Where to see usage</CardTitle>
            <CardDescription>
              Live metrics are on{" "}
              <a
                href={AGORA_USAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                console.agora.io/usage
              </a>{" "}
              (same as the embed below when sign-in allows it).
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            <ol className="list-decimal list-inside space-y-2">
              <li>Sign in to Agora (SSO) if prompted.</li>
              <li>
                Confirm the active project matches your App ID (
                {status.appIdConfigured && status.appIdPreview ? (
                  <span className="font-mono text-xs text-foreground">{status.appIdPreview}…</span>
                ) : (
                  <span className="text-amber-600 dark:text-amber-500">configure AGORA_APP_ID</span>
                )}
                ).
              </li>
              <li>
                Use <span className="font-medium text-foreground">Usage</span> for real-time totals;{" "}
                <span className="font-medium text-foreground">Analytics</span> or{" "}
                <span className="font-medium text-foreground">Billing</span> for deeper reports and invoices.
              </li>
            </ol>
            <div className="flex flex-wrap gap-2">
              <a
                href="https://docs.agora.io/en/agora-analytics/overview/product-overview"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "outline", size: "sm" }), "gap-1.5")}
              >
                Analytics docs
                <ExternalLink className="h-3.5 w-3.5" aria-hidden />
              </a>
              <a
                href="https://www.agora.io/en/pricing/"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "outline", size: "sm" }), "gap-1.5")}
              >
                Pricing
                <ExternalLink className="h-3.5 w-3.5" aria-hidden />
              </a>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Real-time usage dashboard</CardTitle>
          <CardDescription>
            Embedded view of Agora&apos;s usage page. If you only see a sign-in or blank area, open{" "}
            <a
              href={AGORA_USAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              {AGORA_USAGE_URL}
            </a>{" "}
            in a new tab—many browsers block console SSO inside iframes.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AgoraUsageConsoleEmbed />
        </CardContent>
      </Card>
    </div>
  )
}
