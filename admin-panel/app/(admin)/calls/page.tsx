import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { CallsTable } from "./calls-table"

export default async function CallsPage() {
  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Calls & Activity</h2>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Call Logs</CardTitle>
          <CardDescription>
            Detailed history of all voice and video calls between users and hosts.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CallsTable />
        </CardContent>
      </Card>
    </div>
  )
}
