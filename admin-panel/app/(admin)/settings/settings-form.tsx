"use client"

import { useState } from "react"
import { Save, AlertTriangle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export function SettingsForm() {
  const [settings, setSettings] = useState({
    commissionRate: 40, // 40% to admin, 60% to host
    minPayout: 1000,
    coinRate: 1, // 1 INR = 1 Coin (base)
    maintenanceMode: false,
  })

  const [saving, setSaving] = useState(false)

  const handleSave = () => {
    setSaving(true)
    setTimeout(() => {
      setSaving(false)
    }, 800)
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-6">
        <div className="grid gap-3">
          <Label htmlFor="commission" className="font-semibold text-base">Platform Commission Rate (%)</Label>
          <div className="text-sm text-muted-foreground flex justify-between">
            <span>Amount deducted from host earnings as platform fee.</span>
            <span className="font-medium text-foreground">Host keeps: {100 - settings.commissionRate}%</span>
          </div>
          <div className="flex items-center gap-4">
            <Input 
              id="commission" 
              type="number" 
              max={100}
              min={0}
              value={settings.commissionRate} 
              onChange={e => setSettings({...settings, commissionRate: Number(e.target.value)})}
              className="w-32" 
            />
            <span className="text-muted-foreground">%</span>
          </div>
        </div>

        <Separator />

        <div className="grid gap-3">
          <Label htmlFor="minPayout" className="font-semibold text-base">Minimum Payout Amount (INR)</Label>
          <div className="text-sm text-muted-foreground">
            Host earnings must exceed this amount to request a withdrawal.
          </div>
          <div className="flex items-center gap-4">
            <span className="text-muted-foreground">₹</span>
            <Input 
              id="minPayout" 
              type="number" 
              value={settings.minPayout} 
              onChange={e => setSettings({...settings, minPayout: Number(e.target.value)})}
              className="w-40" 
            />
          </div>
        </div>

        <Separator />

        <div className="grid gap-3">
          <Label htmlFor="coinRate" className="font-semibold text-base">Base Conversion Rate (INR to Coins)</Label>
          <div className="text-sm text-muted-foreground">
            Default mapping before package bonuses are applied.
          </div>
          <div className="flex items-center gap-4">
            <span className="text-muted-foreground">₹1 = </span>
            <Input 
              id="coinRate" 
              type="number" 
              value={settings.coinRate} 
              onChange={e => setSettings({...settings, coinRate: Number(e.target.value)})}
              className="w-32" 
            />
            <span className="text-muted-foreground">Coins</span>
          </div>
        </div>

        <Separator />

        <div className="grid gap-4 bg-red-50/50 dark:bg-red-950/10 p-4 border rounded-xl border-red-100 dark:border-red-900/30">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="font-semibold text-base text-red-600 dark:text-red-400">Maintenance Mode</Label>
              <div className="text-sm text-muted-foreground">
                Disabled app access for all users and hosts. Only Admins can log in.
              </div>
            </div>
            <Switch 
              checked={settings.maintenanceMode}
              onCheckedChange={v => setSettings({...settings, maintenanceMode: v})}
              className="data-[state=checked]:bg-red-600"
            />
          </div>
          {settings.maintenanceMode && (
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Warning</AlertTitle>
              <AlertDescription>
                Maintenance mode active. Live calls may be abruptly interrupted.
              </AlertDescription>
            </Alert>
          )}
        </div>
      </div>

      <Button size="lg" disabled={saving} onClick={handleSave}>
        {saving ? "Saving..." : (
          <>
            <Save className="mr-2 h-4 w-4" /> Save Configuration
          </>
        )}
      </Button>
    </div>
  )
}
