"use client"

import { useAuth } from "@/lib/auth-context"
import { useAdminView } from "@/lib/admin-view-context"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tv, LogOut, User } from "lucide-react"
import Link from "next/link"

export function AppHeader() {
  const { user, userPlan, logout } = useAuth()
  const { isAdminViewingAsUser } = useAdminView()

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/dashboard" className="flex items-center gap-2">
          <Tv className="h-5 w-5 text-primary" />
          <span className="text-lg font-bold text-foreground">StreamTV</span>
        </Link>
        <div className="flex items-center gap-3">
          {isAdminViewingAsUser && (
            <Badge variant="secondary" className="border border-primary/30 bg-primary/10 text-primary">
              Vista Usuario
            </Badge>
          )}
          {!isAdminViewingAsUser && userPlan && (
            <Badge variant="secondary" className="hidden sm:flex">
              {userPlan.name}
            </Badge>
          )}
          <div className="hidden items-center gap-1.5 sm:flex">
            <User className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">{user?.name}</span>
          </div>
          {!isAdminViewingAsUser && (
            <Button variant="ghost" size="sm" onClick={logout} className="text-muted-foreground hover:text-foreground">
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline ml-1">Salir</span>
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}
