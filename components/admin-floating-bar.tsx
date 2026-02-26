"use client"

import { useAdminView } from "@/lib/admin-view-context"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Shield, ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

export function AdminFloatingBar() {
  const { isAdminViewingAsUser, setAdminViewingAsUser } = useAdminView()
  const { user } = useAuth()
  const router = useRouter()

  if (!isAdminViewingAsUser || user?.role !== "admin") return null

  function handleBackToAdmin() {
    setAdminViewingAsUser(false)
    router.push("/admin")
  }

  return (
    <div className="fixed bottom-20 left-1/2 z-[100] -translate-x-1/2 sm:bottom-6">
      <div className="flex items-center gap-3 rounded-full border border-primary/40 bg-background/95 px-4 py-2 shadow-lg shadow-primary/10 backdrop-blur-md">
        <Shield className="h-4 w-4 text-primary" />
        <span className="text-sm font-medium text-foreground">Vista de Usuario</span>
        <Button
          size="sm"
          variant="default"
          onClick={handleBackToAdmin}
          className="h-7 gap-1 rounded-full px-3 text-xs"
        >
          <ArrowLeft className="h-3 w-3" />
          Volver al Admin
        </Button>
      </div>
    </div>
  )
}
