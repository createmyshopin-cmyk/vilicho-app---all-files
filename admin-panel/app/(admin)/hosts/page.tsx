import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { HostsTable } from "./hosts-table"

export default async function HostsPage() {
  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Hosts Management</h2>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Hosts</TabsTrigger>
          <TabsTrigger value="pending">Pending Verification</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>All Verified & Existing Hosts</CardTitle>
              <CardDescription>
                View all hosts on the platform.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <HostsTable filter="all" />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="pending" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Pending Verification</CardTitle>
              <CardDescription>
                Hosts awaiting admin approval to become active.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <HostsTable filter="pending" />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
