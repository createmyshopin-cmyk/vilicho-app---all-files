"use client"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const mockCalls = [
  { id: "CAL-8923", user: "Rohan K.", host: "Priya S.", type: "Video", duration: "12m 45s", coins: 250, status: "completed", date: "2 mins ago" },
  { id: "CAL-8922", user: "Alex T.", host: "Neha M.", type: "Voice", duration: "5m 20s", coins: 80, status: "completed", date: "15 mins ago" },
  { id: "CAL-8921", user: "Karan B.", host: "Ananya", type: "Video", duration: "0m 0s", coins: 0, status: "failed", date: "1 hr ago" },
  { id: "CAL-8920", user: "Rahul R.", host: "Sneha V.", type: "Voice", duration: "25m 10s", coins: 500, status: "ongoing", date: "Now" },
  { id: "CAL-8919", user: "Samir K.", host: "Priya S.", type: "Video", duration: "8m 50s", coins: 180, status: "completed", date: "2 hrs ago" },
]

export function RecentCallsTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Call ID</TableHead>
          <TableHead>User</TableHead>
          <TableHead>Host</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Duration</TableHead>
          <TableHead className="text-right">Coins</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {mockCalls.map((call) => (
          <TableRow key={call.id}>
            <TableCell className="font-medium">{call.id}</TableCell>
            <TableCell>{call.user}</TableCell>
            <TableCell>{call.host}</TableCell>
            <TableCell>
              <Badge variant={
                call.type.toLowerCase() === 'video' ? 'video' : 'voice'
              } className="capitalize">
                {call.type}
              </Badge>
            </TableCell>
            <TableCell>{call.duration}</TableCell>
            <TableCell className="text-right">{call.coins} Coins</TableCell>
            <TableCell>
              <Badge variant={
                call.status === 'completed' ? 'success' : 
                call.status === 'ongoing' ? 'secondary' : 'destructive'
              }>
                {call.status}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
