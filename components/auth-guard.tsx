"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Spinner } from "@/components/ui/spinner"

interface AuthGuardProps {
  children: React.ReactNode
  requireAdmin?: boolean
  allowAdminPreview?: boolean
}

export function AuthGuard({ children, requireAdmin = false, allowAdminPreview = false }: AuthGuardProps) {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (isLoading) return
    if (!user) {
      router.replace("/login")
      return
    }
    // Admin previewing user view is always allowed
    if (allowAdminPreview && user.role === "admin") return
    if (user.paymentStatus !== "active" && user.role !== "admin") {
      router.replace("/login")
      return
    }
    if (requireAdmin && user.role !== "admin") {
      router.replace("/dashboard")
      return
    }
  }, [user, isLoading, requireAdmin, allowAdminPreview, router])

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Spinner className="h-8 w-8 text-primary" />
      </div>
    )
  }

  if (!user) return null
  if (allowAdminPreview && user.role === "admin") return <>{children}</>
  if (user.paymentStatus !== "active" && user.role !== "admin") return null
  if (requireAdmin && user.role !== "admin") return null

  return <>{children}</>
}
