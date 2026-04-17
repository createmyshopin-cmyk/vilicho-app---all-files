import { AgoraSettingsCard } from "@/components/agora-settings-card"
import { RazorpaySettingsCard } from "@/components/razorpay-settings-card"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { SettingsForm } from "./settings-form"

export const dynamic = "force-dynamic"

export default async function SettingsPage() {
  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Platform Settings</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle>Global Economy Rules</CardTitle>
            <CardDescription>
              Configure commissions, minimum payouts, and conversion rates.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SettingsForm />
          </CardContent>
        </Card>

        <AgoraSettingsCard />

        <RazorpaySettingsCard />
      </div>
    </div>
  )
}
