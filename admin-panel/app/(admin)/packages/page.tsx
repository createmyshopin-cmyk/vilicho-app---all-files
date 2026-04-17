import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { PackagesTable } from "./packages-table"

export default async function PackagesPage() {
  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Coin Packages</h2>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Manage Packages</CardTitle>
          <CardDescription>
            Create, edit, and toggle active coin purchasing packages for users.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <PackagesTable />
        </CardContent>
      </Card>
    </div>
  )
}
