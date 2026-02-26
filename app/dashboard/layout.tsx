"use client"

import { useAuth } from "@/lib/auth-context"
import { useAdminView } from "@/lib/admin-view-context"
import { AuthGuard } from "@/components/auth-guard"
import { AppHeader } from "@/components/app-header"
import { MobileNav } from "@/components/mobile-nav"
import { AdminFloatingBar } from "@/components/admin-floating-bar"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  const { isAdminViewingAsUser } = useAdminView()

  // Allow admin viewing as user to bypass the normal user guard
  const isAdminPreview = user?.role === "admin" && isAdminViewingAsUser

  return (
    <AuthGuard allowAdminPreview={isAdminPreview}>
      <div className="flex min-h-screen flex-col bg-background">
        <AppHeader />
        <main className="flex-1 pb-16 sm:pb-0">{children}</main>
        <MobileNav />
        <AdminFloatingBar />
      </div>
    </AuthGuard>
  )
}
