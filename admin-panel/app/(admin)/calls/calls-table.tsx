"use client"

import { useState } from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon, Download, Search, Settings2 } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const mockCalls = [
  { id: "CAL-8923", user: "Rohan K.", host: "Priya S.", type: "video", duration: "12m 45s", coins: 250, status: "completed", date: new Date("2024-04-16T12:05:00") },
  { id: "CAL-8922", user: "Alex T.", host: "Neha M.", type: "voice", duration: "5m 20s", coins: 80, status: "completed", date: new Date("2024-04-16T11:45:00") },
  { id: "CAL-8921", user: "Karan B.", host: "Ananya", type: "video", duration: "0m 0s", coins: 0, status: "failed", date: new Date("2024-04-16T10:30:00") },
  { id: "CAL-8920", user: "Rahul R.", host: "Sneha V.", type: "voice", duration: "25m 10s", coins: 500, status: "ongoing", date: new Date("2024-04-16T13:00:00") },
  { id: "CAL-8919", user: "Samir K.", host: "Priya S.", type: "video", duration: "8m 50s", coins: 180, status: "completed", date: new Date("2024-04-15T18:20:00") },
]

export function CallsTable() {
  const [date, setDate] = useState<{ from: Date; to?: Date } | undefined>()
  const [selectedCall, setSelectedCall] = useState<typeof mockCalls[0] | null>(null)

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center space-x-2">
          <Popover>
            <PopoverTrigger render={
              <Button
                variant={"outline"}
                className={cn(
                  "w-[260px] justify-start text-left font-normal",
                  !date && "text-muted-foreground"
                )}
              />
            }>
              <CalendarIcon className="mr-2 h-4 w-4" />
              {date?.from ? (
                date.to ? (
                  <>
                    {format(date.from, "LLL dd, y")} -{" "}
                    {format(date.to, "LLL dd, y")}
                  </>
                ) : (
                  format(date.from, "LLL dd, y")
                )
              ) : (
                <span>Pick a date range</span>
              )}
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                initialFocus
                mode="range"
                defaultMonth={date?.from}
                selected={{ from: date?.from, to: date?.to }}
                onSelect={(range) => setDate(range as any)}
                numberOfMonths={2}
              />
            </PopoverContent>
          </Popover>
          <Button variant="outline" className="hidden sm:flex">
            <Settings2 className="mr-2 h-4 w-4" />
            Filters
          </Button>
        </div>
        
        <Button variant="secondary">
          <Download className="mr-2 h-4 w-4" />
          Export CSV
        </Button>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Call ID</TableHead>
              <TableHead>Date & Time</TableHead>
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
              <Dialog key={call.id}>
                <DialogTrigger render={<TableRow className="cursor-pointer hover:bg-muted/50" onClick={() => setSelectedCall(call)} />}>
                  <TableCell className="font-medium text-primary">{call.id}</TableCell>
                  <TableCell>{format(call.date, "PP p")}</TableCell>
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
                  <TableCell className="text-right font-medium">{call.coins} Coins</TableCell>
                  <TableCell>
                    <Badge variant={
                      call.status === 'completed' ? 'success' : 
                      call.status === 'ongoing' ? 'secondary' : 'destructive'
                    } className="capitalize">
                      {call.status}
                    </Badge>
                  </TableCell>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Call Details - {call.id}</DialogTitle>
                    <DialogDescription>
                      Complete diagnostic overview of this session.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <span className="font-semibold">Status:</span>
                      <Badge className="col-span-3 w-fit capitalize" variant={
                        call.status === 'completed' ? 'default' : 
                        call.status === 'ongoing' ? 'secondary' : 'destructive'
                      }>{call.status}</Badge>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <span className="font-semibold">Type:</span>
                      <span className="col-span-3 capitalize">{call.type} Call</span>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <span className="font-semibold">Participants:</span>
                      <span className="col-span-3">{call.user} (User) &rarr; {call.host} (Host)</span>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <span className="font-semibold">Started at:</span>
                      <span className="col-span-3">{format(call.date, "PPpp")}</span>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <span className="font-semibold">Duration:</span>
                      <span className="col-span-3">{call.duration}</span>
                    </div>
                    <div className="grid px-4 py-3 bg-muted rounded-lg mt-2">
                      <span className="text-sm font-semibold flex justify-between">
                        <span>Coins Deducted (User)</span>
                        <span>{call.coins} Coins</span>
                      </span>
                      <span className="text-sm text-muted-foreground flex justify-between">
                        <span>Coins Earned (Host @ 60%)</span>
                        <span>{Math.floor(call.coins * 0.6)} Coins</span>
                      </span>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
