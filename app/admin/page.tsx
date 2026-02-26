"use client"

import { StatsCards } from "@/components/admin/stats-cards"
import { getUsers, getChannels, getCategories } from "@/lib/data"
import { Badge } from "@/components/ui/badge"

export default function AdminDashboard() {
  const users = getUsers().filter((u) => u.role === "user")
  const channels = getChannels()
  const categories = getCategories()

  // Recent users
  const recentUsers = [...users]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5)

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Panel de Administracion</h1>
        <p className="text-sm text-muted-foreground">Vista general del sistema</p>
      </div>

      <StatsCards />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Users */}
        <div className="rounded-lg border border-border bg-card p-4">
          <h2 className="mb-4 text-lg font-semibold text-foreground">Usuarios Recientes</h2>
          <div className="flex flex-col gap-3">
            {recentUsers.map((user) => (
              <div key={user.id} className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-foreground">{user.name}</span>
                  <span className="text-xs text-muted-foreground">{user.email}</span>
                </div>
                <Badge
                  variant={user.paymentStatus === "active" ? "default" : user.paymentStatus === "pending" ? "secondary" : "destructive"}
                  className={user.paymentStatus === "active" ? "bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20" : ""}
                >
                  {user.paymentStatus === "active" ? "Activo" : user.paymentStatus === "pending" ? "Pendiente" : "Inactivo"}
                </Badge>
              </div>
            ))}
            {recentUsers.length === 0 && (
              <p className="text-sm text-muted-foreground">No hay usuarios registrados</p>
            )}
          </div>
        </div>

        {/* Categories overview */}
        <div className="rounded-lg border border-border bg-card p-4">
          <h2 className="mb-4 text-lg font-semibold text-foreground">Categorias</h2>
          <div className="flex flex-col gap-3">
            {categories.map((cat) => {
              const count = channels.filter((ch) => ch.categoryId === cat.id).length
              return (
                <div key={cat.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-foreground">{cat.name}</span>
                    {!cat.isActive && <Badge variant="secondary" className="text-xs">Inactiva</Badge>}
                  </div>
                  <span className="text-sm text-muted-foreground">{count} canales</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
