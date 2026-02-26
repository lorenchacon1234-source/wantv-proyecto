"use client"

import { useState, useMemo } from "react"
import { useAuth } from "@/lib/auth-context"
import { useAdminView } from "@/lib/admin-view-context"
import { getChannels, getCategories, updateChannel, deleteChannel, type Channel } from "@/lib/data"
import { CategoryFilter } from "@/components/category-filter"
import { ChannelCard } from "@/components/channel-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Pencil, Trash2, Plus } from "lucide-react"
import { ChannelFormDialog } from "@/components/admin/channel-form-dialog"

export default function DashboardPage() {
  const { user, userPlan } = useAuth()
  const { isAdminViewingAsUser } = useAdminView()
  const isAdmin = user?.role === "admin" && isAdminViewingAsUser
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [editChannel, setEditChannel] = useState<Channel | null>(null)
  const [showAddChannel, setShowAddChannel] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  const allCategories = getCategories()
  const allChannels = getChannels()

  // Admin sees all categories; user sees only their plan's
  const userCategories = useMemo(() => {
    if (isAdmin) return allCategories.filter((c) => c.isActive)
    if (!userPlan) return []
    return allCategories.filter((c) => userPlan.categoryIds.includes(c.id) && c.isActive)
  }, [userPlan, allCategories, isAdmin])

  // Admin sees all active channels; user sees only plan-based
  const filteredChannels = useMemo(() => {
    let channels: typeof allChannels
    if (isAdmin) {
      channels = allChannels.filter((ch) => ch.isActive)
    } else {
      const allowedCategoryIds = userPlan?.categoryIds || []
      channels = allChannels.filter((ch) => allowedCategoryIds.includes(ch.categoryId) && ch.isActive)
    }
    if (selectedCategory) {
      channels = channels.filter((ch) => ch.categoryId === selectedCategory)
    }
    return channels
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allChannels, userPlan, selectedCategory, isAdmin, refreshKey])

  function handleDeleteChannel(id: string) {
    deleteChannel(id)
    setRefreshKey((k) => k + 1)
  }

  function handleChannelSaved() {
    setEditChannel(null)
    setShowAddChannel(false)
    setRefreshKey((k) => k + 1)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      {/* Welcome */}
      <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            {"Hola, "}{user?.name}
          </h1>
          <div className="flex items-center gap-2">
            <p className="text-sm text-muted-foreground">
              {isAdmin ? "Viendo como usuario - Todos los canales" : "Tu plan actual:"}
            </p>
            {!isAdmin && <Badge variant="secondary">{userPlan?.name || "Sin plan"}</Badge>}
            {isAdmin && <Badge variant="secondary" className="bg-primary/10 text-primary">Admin Preview</Badge>}
          </div>
        </div>
        {isAdmin && (
          <Button size="sm" onClick={() => setShowAddChannel(true)} className="mt-3 gap-1.5 sm:mt-0">
            <Plus className="h-4 w-4" />
            Agregar Canal
          </Button>
        )}
      </div>

      {/* Category filter */}
      <div className="mb-6">
        <CategoryFilter
          categories={userCategories}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />
      </div>

      {/* Channels grid */}
      {filteredChannels.length > 0 ? (
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredChannels.map((channel) => (
            <div key={channel.id} className="relative group/card">
              <ChannelCard channel={channel} />
              {isAdmin && (
                <div className="absolute right-2 top-2 z-10 flex gap-1 opacity-0 transition-opacity group-hover/card:opacity-100">
                  <Button
                    size="icon"
                    variant="secondary"
                    className="h-7 w-7 rounded-full bg-background/90 shadow-sm backdrop-blur-sm"
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      setEditChannel(channel)
                    }}
                  >
                    <Pencil className="h-3 w-3" />
                  </Button>
                  <Button
                    size="icon"
                    variant="destructive"
                    className="h-7 w-7 rounded-full shadow-sm"
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      handleDeleteChannel(channel.id)
                    }}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <p className="text-lg font-medium text-muted-foreground">No hay canales disponibles</p>
          <p className="mt-1 text-sm text-muted-foreground">Selecciona otra categoria o contacta al soporte.</p>
        </div>
      )}

      {/* Edit channel dialog */}
      {editChannel && (
        <ChannelFormDialog
          channel={editChannel}
          open={!!editChannel}
          onOpenChange={(open) => !open && setEditChannel(null)}
          onSaved={handleChannelSaved}
        />
      )}

      {/* Add channel dialog */}
      {showAddChannel && (
        <ChannelFormDialog
          open={showAddChannel}
          onOpenChange={setShowAddChannel}
          onSaved={handleChannelSaved}
        />
      )}
    </div>
  )
}
