import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar"
import { AdminSidebar } from "@/components/admin-sidebar"
import { ReactNode } from "react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { LiveHostsCounter } from "@/components/live-hosts-counter"

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <AdminSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between border-b bg-card px-8">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <h1 className="text-[18px] font-semibold hidden md:block tracking-tight text-foreground">Platform Overview</h1>
          </div>
          <nav className="flex items-center gap-6">
            <div className="hidden sm:block">
              <LiveHostsCounter initialValue={142} />
            </div>
            <div className="flex items-center gap-3">
               <span className="text-[14px] text-foreground font-medium">Admin Manager</span>
               <Avatar className="h-8 w-8 rounded-full border">
                 <AvatarFallback className="bg-muted">AM</AvatarFallback>
               </Avatar>
            </div>
          </nav>
        </header>
        <main className="flex-1 overflow-auto bg-background">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
