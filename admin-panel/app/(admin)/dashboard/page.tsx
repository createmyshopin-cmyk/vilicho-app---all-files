import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Video, PhoneCall, IndianRupee } from "lucide-react"
import { DashboardCharts } from "@/components/dashboard-charts"
import { RecentCallsTable } from "@/components/recent-calls-table"
import { LiveHostsCounter } from "@/components/live-hosts-counter"
import { IntegrationHealthStrip } from "@/components/integration-health-strip"

// For preview purpose, generate some mock server-fetched metrics
const metrics = {
  totalUsers: 14205,
  activeHosts: 342,
  callsToday: 1854,
  revenueToday: 42500,
}

export default async function DashboardPage() {
  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <IntegrationHealthStrip />

      <div className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0">
        <h2 className="text-3xl font-bold tracking-tight">Overview</h2>
        <div className="flex items-center space-x-2">
          <LiveHostsCounter initialValue={metrics.activeHosts} />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-[13px] text-muted-foreground font-normal">Total Platform Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold">{metrics.totalUsers.toLocaleString()}</span>
              <span className="text-[12px] font-medium text-green-500">+12%</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-[13px] text-muted-foreground font-normal">Active Hosts / Verified</CardTitle>
            <Video className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold">{metrics.activeHosts}</span>
              <span className="text-[12px] font-medium text-green-500">+5.2%</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-[13px] text-muted-foreground font-normal">Calls Today</CardTitle>
            <PhoneCall className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold">{metrics.callsToday.toLocaleString()}</span>
              <span className="text-[12px] font-medium text-green-500">+18%</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-[13px] text-muted-foreground font-normal">Revenue Today (INR)</CardTitle>
            <IndianRupee className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold">₹{metrics.revenueToday.toLocaleString()}</span>
              <span className="text-[12px] font-medium text-green-500">+21%</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 max-h-[400px]">
          <CardHeader>
            <CardTitle>Calls Overview (Last 30 Days)</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <DashboardCharts type="line" />
          </CardContent>
        </Card>
        <Card className="col-span-3 max-h-[400px]">
          <CardHeader>
            <CardTitle>Call Type Split</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <DashboardCharts type="pie" />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-1">
        <Card>
          <CardHeader>
            <CardTitle>Recent Calls</CardTitle>
          </CardHeader>
          <CardContent>
            <RecentCallsTable />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
