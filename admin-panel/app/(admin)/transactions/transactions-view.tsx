"use client"

import { useState } from "react"
import { format } from "date-fns"
import { ArrowDownLeft, ArrowUpRight, IndianRupee, RefreshCcw } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const chartData = [
  { date: "Apr 10", revenue: 42000, payout: 21000 },
  { date: "Apr 11", revenue: 48000, payout: 24000 },
  { date: "Apr 12", revenue: 51000, payout: 26000 },
  { date: "Apr 13", revenue: 38000, payout: 19000 },
  { date: "Apr 14", revenue: 46000, payout: 23000 },
  { date: "Apr 15", revenue: 59000, payout: 29500 },
  { date: "Apr 16", revenue: 42500, payout: 21250 },
]

const mockTxns = [
  { id: "TXN-0010", user: "Rohan K.", type: "purchase", amount: 500, inr: 500, desc: "Package: 500 Coins + 50 Bonus", date: new Date("2024-04-16T14:20:00") },
  { id: "TXN-0009", user: "Rohan K.", type: "deduct", amount: 250, inr: null, callRef:"CAL-8923", desc: "Call Deduction", date: new Date("2024-04-16T12:05:00") },
  { id: "TXN-0008", user: "Priya S.", type: "earning", amount: 150, inr: 150, callRef:"CAL-8923", desc: "Call Earning (60%)", date: new Date("2024-04-16T12:05:00") },
  { id: "TXN-0007", user: "Sneha V.", type: "earning", amount: 300, inr: 300, callRef:"CAL-8920", desc: "Call Earning (60%)", date: new Date("2024-04-16T13:00:00") },
  { id: "TXN-0006", user: "Amit P.", type: "refund", amount: 50, inr: null, callRef:"CAL-8812", desc: "Dispute Refund", date: new Date("2024-04-15T09:10:00") },
]

export function TransactionsView() {
  const [filter, setFilter] = useState("all")

  const filteredTxns = filter === "all" ? mockTxns : mockTxns.filter(t => t.type === filter)

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <IndianRupee className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹12,45,000</div>
            <p className="text-xs text-muted-foreground">
              +15.2% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Payouts</CardTitle>
            <ArrowUpRight className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹3,20,500</div>
            <p className="text-xs text-muted-foreground">
              To be cleared by 1st May
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Daily Revenue vs Payouts</CardTitle>
          <CardDescription>Last 7 days visual summary.</CardDescription>
        </CardHeader>
        <CardContent className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
              <XAxis dataKey="date" tickLine={false} axisLine={false} className="text-muted-foreground text-xs" />
              <YAxis tickLine={false} axisLine={false} className="text-muted-foreground text-xs" />
              <Tooltip 
                contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', color: 'hsl(var(--foreground))' }}
                itemStyle={{ color: 'hsl(var(--foreground))' }}
                cursor={{ fill: 'hsl(var(--muted))', opacity: 0.4 }}
              />
              <Bar dataKey="revenue" name="Revenue (INR)" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              <Bar dataKey="payout" name="Host Payouts" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle>Transaction History</CardTitle>
            <CardDescription>Comprehensive coin and real-money logs.</CardDescription>
          </div>
          <Tabs value={filter} onValueChange={setFilter}>
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="purchase">Purchases</TabsTrigger>
              <TabsTrigger value="earning">Earnings</TabsTrigger>
              <TabsTrigger value="deduct">Deductions</TabsTrigger>
              <TabsTrigger value="refund">Refunds</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Txn ID</TableHead>
                <TableHead>Date & Time</TableHead>
                <TableHead>User/Host</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Reference</TableHead>
                <TableHead className="text-right">Coins</TableHead>
                <TableHead className="text-right">Amount (INR)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTxns.map((txn) => (
                <TableRow key={txn.id}>
                  <TableCell className="font-medium text-muted-foreground">{txn.id}</TableCell>
                  <TableCell>{format(txn.date, "PP p")}</TableCell>
                  <TableCell>{txn.user}</TableCell>
                  <TableCell>
                    <Badge variant={
                      txn.type === 'purchase' ? 'default' : 
                      txn.type === 'earning' ? 'outline' : 
                      txn.type === 'refund' ? 'secondary' : 'destructive'
                    } className="capitalize">
                      {txn.type === 'earning' ? <ArrowDownLeft className="mr-1 h-3 w-3" /> : null}
                      {txn.type === 'purchase' ? <ArrowDownLeft className="mr-1 h-3 w-3" /> : null}
                      {txn.type === 'deduct' ? <ArrowUpRight className="mr-1 h-3 w-3" /> : null}
                      {txn.type === 'refund' ? <RefreshCcw className="mr-1 h-3 w-3" /> : null}
                      {txn.type}
                    </Badge>
                  </TableCell>
                  <TableCell>{txn.desc}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">{txn.callRef || '-'}</TableCell>
                  <TableCell className="text-right font-medium">
                    {txn.type === 'deduct' ? '-' : '+'}{txn.amount}
                  </TableCell>
                  <TableCell className="text-right">
                    {txn.inr ? `₹${txn.inr}` : '-'}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
