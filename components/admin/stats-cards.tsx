"use client"

import { getUsers, getChannels, getPlans } from "@/lib/data"
import { Users, Tv, DollarSign, TrendingUp } from "lucide-react"

export function StatsCards() {
  const users = getUsers().filter((u) => u.role === "user")
  const channels = getChannels()
  const plans = getPlans()

  const activeUsers = users.filter((u) => u.paymentStatus === "active")
  const estimatedRevenue = users
    .filter((u) => u.paymentStatus === "active" && u.planId)
    .reduce((sum, u) => {
      const plan = plans.find((p) => p.id === u.planId)
      return sum + (plan?.price || 0)
    }, 0)

  const stats = [
    { label: "Total Usuarios", value: users.length, icon: Users, color: "text-primary" },
    { label: "Usuarios Activos", value: activeUsers.length, icon: TrendingUp, color: "text-emerald-500" },
    { label: "Total Canales", value: channels.length, icon: Tv, color: "text-primary" },
    { label: "Ingreso Estimado", value: `$${estimatedRevenue.toFixed(2)}`, icon: DollarSign, color: "text-emerald-500" },
  ]

  return (
    <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <div key={stat.label} className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-muted-foreground">{stat.label}</p>
              <Icon className={`h-4 w-4 ${stat.color}`} />
            </div>
            <p className="mt-2 text-2xl font-bold text-foreground">{stat.value}</p>
          </div>
        )
      })}
    </div>
  )
}
