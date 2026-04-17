"use client"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar"
import { LayoutDashboard, Users, Video, IndianRupee, HandCoins, Settings, BarChart2, Activity } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const navItems = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Users", url: "/users", icon: Users },
  { title: "Hosts", url: "/hosts", icon: Video },
  { title: "Calls", url: "/calls", icon: BarChart2 },
  { title: "Agora Usage", url: "/agora-usage", icon: Activity },
  { title: "Transactions", url: "/transactions", icon: IndianRupee },
  { title: "Packages", url: "/packages", icon: HandCoins },
  { title: "Settings", url: "/settings", icon: Settings },
]

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar variant="sidebar" className="border-r">
      <SidebarHeader className="flex h-16 shrink-0 justify-center border-b px-6 transition-all border-b-border/30">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-[18px]">
            V
          </div>
          <span className="truncate text-[20px] font-bold tracking-tight">VoxAdmin</span>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground/60 px-6">Navigation</SidebarGroupLabel>
          <SidebarGroupContent className="px-2">
            <SidebarMenu>
              {navItems.map((item) => {
                const isActive = pathname?.startsWith(item.url)
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      render={<Link href={item.url} className="flex items-center gap-3" />}
                      isActive={isActive} 
                      tooltip={item.title}
                      className="px-4 py-6 h-auto data-[active=true]:border-l-4 data-[active=true]:border-l-primary data-[active=true]:rounded-none data-[active=true]:bg-sidebar-accent"
                    >
                      <item.icon className="h-5 w-5" />
                      <span className="text-sm font-medium">{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-t-border/30 p-6">
        <div className="text-[11px] text-muted-foreground uppercase tracking-[1px] font-medium">
          Version 2.4.0-pro
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
