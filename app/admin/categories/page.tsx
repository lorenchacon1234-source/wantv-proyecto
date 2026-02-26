"use client"

import { useState, useMemo } from "react"
import { getCategories, getChannels, toggleCategory } from "@/lib/data"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"

export default function AdminCategoriesPage() {
  const [refreshKey, setRefreshKey] = useState(0)

  const categories = useMemo(() => {
    return getCategories()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshKey])

  const channels = getChannels()

  const handleToggle = (id: string) => {
    toggleCategory(id)
    setRefreshKey((k) => k + 1)
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Gestion de Categorias</h1>
        <p className="text-sm text-muted-foreground">Administra las categorias de canales</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => {
          const channelCount = channels.filter((ch) => ch.categoryId === cat.id).length
          const activeChannels = channels.filter((ch) => ch.categoryId === cat.id && ch.isActive).length

          return (
            <div key={cat.id} className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-foreground">{cat.name}</h3>
                  <Badge variant={cat.isActive ? "default" : "secondary"} className={cat.isActive ? "bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20" : ""}>
                    {cat.isActive ? "Activa" : "Inactiva"}
                  </Badge>
                </div>
                <Switch checked={cat.isActive} onCheckedChange={() => handleToggle(cat.id)} />
              </div>
              <p className="text-sm text-muted-foreground">{cat.description}</p>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span>{channelCount} canales totales</span>
                <span>{activeChannels} activos</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
