"use client"

import { useAuth } from "@/lib/auth-context"
import { useAdminView } from "@/lib/admin-view-context"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Tv, LogOut, Eye } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export function AdminHeader() {
  const { user, logout } = useAuth()
  const { setAdminViewingAsUser } = useAdminView()
  const router = useRouter()

  function handleToggleToUser() {
    setAdminViewingAsUser(true)
    router.push("/dashboard")
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="flex h-14 items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <Link href="/admin" className="flex items-center gap-2">
            <Tv className="h-5 w-5 text-primary" />
            <span className="text-lg font-bold text-foreground">StreamTV</span>
          </Link>
          <span className="hidden rounded bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary sm:inline">Admin</span>
        </div>

        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            onClick={handleToggleToUser}
            className="gap-1.5 border-primary/30 text-primary hover:bg-primary/10"
          >
            <Eye className="h-4 w-4" />
            <span className="hidden sm:inline">Vista Usuario</span>
          </Button>

          <div className="hidden items-center gap-1.5 sm:flex">
            <span className="text-sm text-muted-foreground">{user?.name}</span>
          </div>

          <Button variant="ghost" size="sm" onClick={logout} className="text-muted-foreground hover:text-foreground">
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  )
}
