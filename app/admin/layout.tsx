"use client"

import { AuthGuard } from "@/components/auth-guard"
import { AdminHeader } from "@/components/admin/admin-header"
import { AdminSidebar, AdminMobileNav } from "@/components/admin/sidebar"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard requireAdmin>
      <div className="flex min-h-screen flex-col bg-background">
        <AdminHeader />
        <AdminMobileNav />
        <div className="flex flex-1">
          <AdminSidebar />
          <main className="flex-1 overflow-y-auto p-4 md:p-6">{children}</main>
        </div>
      </div>
    </AuthGuard>
  )
}
