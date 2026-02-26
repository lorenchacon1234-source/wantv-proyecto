"use client"

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react"
import { type User, getUserByEmail, initializeData, getPlanById, type Plan } from "@/lib/data"

interface AuthContextType {
  user: User | null
  userPlan: Plan | null
  isLoading: boolean
  login: (email: string, password: string) => { success: boolean; error?: string }
  logout: () => void
  refreshUser: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const SESSION_KEY = "iptv_session"

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [userPlan, setUserPlan] = useState<Plan | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    initializeData()
    const sessionEmail = localStorage.getItem(SESSION_KEY)
    if (sessionEmail) {
      const found = getUserByEmail(sessionEmail)
      if (found) {
        setUser(found)
        if (found.planId) setUserPlan(getPlanById(found.planId) ?? null)
      } else {
        localStorage.removeItem(SESSION_KEY)
      }
    }
    setIsLoading(false)
  }, [])

  const login = useCallback((email: string, password: string) => {
    const found = getUserByEmail(email)
    if (!found) return { success: false, error: "Correo o contrasena incorrectos" }
    if (found.password !== password) return { success: false, error: "Correo o contrasena incorrectos" }
    if (found.paymentStatus === "pending") return { success: false, error: "Tu pago esta siendo verificado. Por favor espera la confirmacion." }
    if (found.paymentStatus === "inactive" && found.role !== "admin") return { success: false, error: "Tu cuenta esta inactiva. Contacta al soporte." }
    localStorage.setItem(SESSION_KEY, found.email)
    setUser(found)
    if (found.planId) setUserPlan(getPlanById(found.planId) ?? null)
    return { success: true }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
    setUserPlan(null)
  }, [])

  const refreshUser = useCallback(() => {
    if (!user) return
    const found = getUserByEmail(user.email)
    if (found) {
      setUser(found)
      if (found.planId) setUserPlan(getPlanById(found.planId) ?? null)
    }
  }, [user])

  return (
    <AuthContext.Provider value={{ user, userPlan, isLoading, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
