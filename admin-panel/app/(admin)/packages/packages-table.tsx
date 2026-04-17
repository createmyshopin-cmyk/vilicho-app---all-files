"use client"

import { useState } from "react"
import { Plus, PencilLine, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const initialPackages = [
  { id: "PKG-01", name: "Starter Bundle", coins: 100, bonus: 0, priceInr: 100, active: true },
  { id: "PKG-02", name: "Value Pack", coins: 500, bonus: 50, priceInr: 500, active: true },
  { id: "PKG-03", name: "Pro Tier", coins: 1000, bonus: 150, priceInr: 1000, active: true },
  { id: "PKG-04", name: "Whale Standard", coins: 5000, bonus: 1000, priceInr: 5000, active: false },
]

export function PackagesTable() {
  const [packages, setPackages] = useState(initialPackages)
  const [formData, setFormData] = useState({ name: "", coins: 0, bonus: 0, priceInr: 0 })
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const togglePackage = (id: string, currentStatus: boolean) => {
    setPackages(packages.map(p => p.id === id ? { ...p, active: !currentStatus } : p))
  }

  const handleSave = () => {
    setPackages([...packages, { 
      id: `PKG-0${packages.length + 1}`, 
      name: formData.name, 
      coins: formData.coins, 
      bonus: formData.bonus, 
      priceInr: formData.priceInr, 
      active: true 
    }])
    setIsDialogOpen(false)
    setFormData({ name: "", coins: 0, bonus: 0, priceInr: 0 })
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger render={<Button />}>
            <Plus className="mr-2 h-4 w-4" />
            Add New Package
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add Coin Package</DialogTitle>
              <DialogDescription>
                Create a new package for users to purchase coins.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Package Name</Label>
                <Input id="name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="e.g. Starter Bundle" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="coins">Base Coins</Label>
                  <Input id="coins" type="number" value={formData.coins} onChange={e => setFormData({...formData, coins: Number(e.target.value)})} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="bonus">Bonus Coins</Label>
                  <Input id="bonus" type="number" value={formData.bonus} onChange={e => setFormData({...formData, bonus: Number(e.target.value)})} />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="price">Price (INR)</Label>
                <Input id="price" type="number" value={formData.priceInr} onChange={e => setFormData({...formData, priceInr: Number(e.target.value)})} />
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleSave}>Save Package</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Package ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead className="text-right">Base Coins</TableHead>
              <TableHead className="text-right">Bonus Coins</TableHead>
              <TableHead className="text-right">Total Coins</TableHead>
              <TableHead className="text-right">Price (INR)</TableHead>
              <TableHead className="text-center">Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {packages.map((pkg) => (
              <TableRow key={pkg.id}>
                <TableCell className="font-medium text-muted-foreground">{pkg.id}</TableCell>
                <TableCell className="font-medium">{pkg.name}</TableCell>
                <TableCell className="text-right">{pkg.coins}</TableCell>
                <TableCell className="text-right text-green-600 dark:text-green-400">+{pkg.bonus}</TableCell>
                <TableCell className="text-right font-bold">{pkg.coins + pkg.bonus}</TableCell>
                <TableCell className="text-right font-medium">₹{pkg.priceInr}</TableCell>
                <TableCell className="text-center">
                  <Switch 
                    checked={pkg.active} 
                    onCheckedChange={() => togglePackage(pkg.id, pkg.active)} 
                  />
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon">
                    <PencilLine className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
