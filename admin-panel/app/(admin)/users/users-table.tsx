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
import { MoreHorizontal, Search, ShieldAlert, Edit, Eye, CircleDollarSign } from "lucide-react"

const mockUsers = [
  { id: "USR-001", name: "Rohan Kumar", phone: "+91 9876543210", role: "user", balance: 1200, joined: "2024-01-15", status: "active", avatar: "https://picsum.photos/seed/rohan/100/100" },
  { id: "USR-002", name: "Priya Singh", phone: "+91 9876543211", role: "host", balance: 5400, joined: "2024-02-10", status: "active", avatar: "https://picsum.photos/seed/priya/100/100" },
  { id: "USR-003", name: "Amit Patel", phone: "+91 9876543212", role: "user", balance: 50, joined: "2024-03-22", status: "suspended", avatar: "https://picsum.photos/seed/amit/100/100" },
  { id: "USR-004", name: "Sneha Verma", phone: "+91 9876543213", role: "host", balance: 18200, joined: "2023-11-05", status: "active", avatar: "https://picsum.photos/seed/sneha/100/100" },
  { id: "USR-005", name: "Karan Bajaj", phone: "+91 9876543214", role: "user", balance: 400, joined: "2024-04-01", status: "active", avatar: "https://picsum.photos/seed/karan/100/100" },
]

export function UsersTable() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredUsers = mockUsers.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.phone.includes(searchTerm)
  )

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex flex-1 items-center space-x-2">
          <div className="relative w-64">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name or phone..."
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
              <TableHead>User</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Role</TableHead>
              <TableHead className="text-right">Balance</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-24 text-center">
                  No users found.
                </TableCell>
              </TableRow>
            ) : filteredUsers.map((user) => (
              <TableRow key={user.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.avatar} referrerPolicy="no-referrer" />
                      <AvatarFallback>{user.name.slice(0,2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="font-medium">{user.name}</span>
                      <span className="text-xs text-muted-foreground">{user.id}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{user.phone}</TableCell>
                <TableCell>
                  <Badge variant={user.role === 'admin' ? 'default' : user.role === 'host' ? 'secondary' : 'outline'}>
                    {user.role}
                  </Badge>
                </TableCell>
                <TableCell className="text-right font-medium">{user.balance}</TableCell>
                <TableCell>{user.joined}</TableCell>
                <TableCell>
                  <Badge variant={user.status === 'active' ? 'success' : 'destructive'}>
                    {user.status}
                  </Badge>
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
                      <DropdownMenuItem><Eye className="mr-2 h-4 w-4"/> View Profile</DropdownMenuItem>
                      <DropdownMenuItem><Edit className="mr-2 h-4 w-4"/> Edit User</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem><CircleDollarSign className="mr-2 h-4 w-4"/> Add/Deduct Coins</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive"><ShieldAlert className="mr-2 h-4 w-4"/> Suspend Account</DropdownMenuItem>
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
