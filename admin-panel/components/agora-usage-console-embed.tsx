"use client"

import { ExternalLink } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/** Agora Console — Usage (real-time metrics after sign-in). May not render inside an iframe due to SSO / X-Frame-Options. */
const USAGE_URL = "https://console.agora.io/usage"

export function AgoraUsageConsoleEmbed() {
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">
        After you sign in at Agora, this URL shows live usage (RTC minutes, concurrency, and project usage).
        Embedded views are often blocked for security—if the area below is empty, use{" "}
        <span className="font-medium text-foreground">Open real-time usage</span>.
      </p>
      <div className="overflow-hidden rounded-lg border bg-background shadow-sm">
        <iframe
          title="Agora Console — Usage (real-time)"
          src={USAGE_URL}
          className="h-[min(70vh,720px)] w-full border-0"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-3">
        <p className="text-xs text-muted-foreground">
          <a
            href={USAGE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] text-primary underline-offset-2 hover:underline break-all"
          >
            {USAGE_URL}
          </a>
        </p>
        <a
          href={USAGE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ variant: "secondary", size: "sm" }), "shrink-0 gap-1.5")}
        >
          Open real-time usage
          <ExternalLink className="h-3.5 w-3.5" aria-hidden />
        </a>
      </div>
    </div>
  )
}
