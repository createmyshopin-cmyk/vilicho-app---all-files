"use client"

import { useState } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { MoreHorizontal, Search, CheckCircle, Ban, Star, IndianRupee } from "lucide-react"

const mockHosts = [
  { id: "HST-001", name: "Priya Singh", category: "Entertainment", rating: 4.8, totalCalls: 1240, earnings: 45000, isOnline: true, isVerified: true, avatar: "https://picsum.photos/seed/priya/100/100" },
  { id: "HST-002", name: "Sneha Verma", category: "Astrology", rating: 4.9, totalCalls: 3400, earnings: 182000, isOnline: false, isVerified: true, avatar: "https://picsum.photos/seed/sneha/100/100" },
  { id: "HST-003", name: "Neha M.", category: "Dating", rating: 4.2, totalCalls: 150, earnings: 8000, isOnline: true, isVerified: true, avatar: "https://picsum.photos/seed/neha/100/100" },
  { id: "HST-004", name: "Ananya", category: "Entertainment", rating: 0, totalCalls: 0, earnings: 0, isOnline: false, isVerified: false, avatar: "https://picsum.photos/seed/ananya/100/100" },
]

export function HostsTable({ filter }: { filter: 'all' | 'pending' }) {
  const [searchTerm, setSearchTerm] = useState("")

  let filteredHosts = mockHosts.filter(h => 
    h.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (filter === 'pending') {
    filteredHosts = filteredHosts.filter(h => !h.isVerified)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex flex-1 items-center space-x-2">
          <div className="relative w-64">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Host</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Rating</TableHead>
              <TableHead className="text-right">Total Calls</TableHead>
              <TableHead className="text-right">Earnings</TableHead>
              <TableHead>Online Status</TableHead>
              <TableHead>Verified</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredHosts.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="h-24 text-center">
                  No hosts found.
                </TableCell>
              </TableRow>
            ) : filteredHosts.map((host) => (
              <TableRow key={host.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={host.avatar} referrerPolicy="no-referrer" />
                      <AvatarFallback>{host.name.slice(0,2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="font-medium">{host.name}</span>
                      <span className="text-xs text-muted-foreground">{host.id}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{host.category}</Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star className="h-4 w-4 fill-current" />
                    <span className="font-medium text-foreground">{host.rating.toFixed(1)}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right font-medium">{host.totalCalls.toLocaleString()}</TableCell>
                <TableCell className="text-right font-medium font-mono">₹{host.earnings.toLocaleString()}</TableCell>
                <TableCell>
                  {host.isOnline ? (
                    <Badge variant="outline" className="border-green-500 text-green-600 bg-green-500/10 dark:text-green-400">Online</Badge>
                  ) : (
                    <Badge variant="outline" className="text-muted-foreground">Offline</Badge>
                  )}
                </TableCell>
                <TableCell>
                  {host.isVerified ? (
                    <Badge variant="default" className="bg-blue-500 hover:bg-blue-600">Verified</Badge>
                  ) : (
                    <Badge variant="secondary">Pending</Badge>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger render={
                      <Button variant="ghost" className="h-8 w-8 p-0" />
                    }>
                      <span className="sr-only">Open menu</span>
                      <MoreHorizontal className="h-4 w-4" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      {!host.isVerified && <DropdownMenuItem><CheckCircle className="mr-2 h-4 w-4 text-green-500"/> Verify Host</DropdownMenuItem>}
                      <DropdownMenuItem><Star className="mr-2 h-4 w-4"/> View Reviews</DropdownMenuItem>
                      <DropdownMenuItem><IndianRupee className="mr-2 h-4 w-4"/> View Earnings</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive"><Ban className="mr-2 h-4 w-4"/> Suspend</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
