"use client"

import { use, useMemo, useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { useAdminView } from "@/lib/admin-view-context"
import { getChannelById, getChannels, getCategoryById } from "@/lib/data"
import { EmbedPlayer } from "@/components/embed-player"
import { ChannelCard } from "@/components/channel-card"
import { ChannelFormDialog } from "@/components/admin/channel-form-dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Pencil } from "lucide-react"
import Link from "next/link"

export default function ChannelPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { user, userPlan } = useAuth()
  const { isAdminViewingAsUser } = useAdminView()
  const isAdmin = user?.role === "admin" && isAdminViewingAsUser
  const [editOpen, setEditOpen] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  // Re-fetch on refresh
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const channel = useMemo(() => getChannelById(id), [id, refreshKey])

  const relatedChannels = useMemo(() => {
    if (!channel) return []
    const allowedCategoryIds = isAdmin
      ? [channel.categoryId]
      : (userPlan?.categoryIds || [])
    return getChannels()
      .filter((ch) =>
        ch.categoryId === channel.categoryId &&
        ch.id !== channel.id &&
        ch.isActive &&
        allowedCategoryIds.includes(ch.categoryId)
      )
      .slice(0, 4)
  }, [channel, userPlan, isAdmin, refreshKey])

  if (!channel) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-lg text-muted-foreground">Canal no encontrado</p>
        <Link href="/dashboard">
          <Button variant="outline" className="mt-4">Volver</Button>
        </Link>
      </div>
    )
  }

  const category = getCategoryById(channel.categoryId)

  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      {/* Back button */}
      <Link href="/dashboard" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" />
        Volver a canales
      </Link>

      {/* Player */}
      <EmbedPlayer url={channel.embedUrl} title={channel.name} />

      {/* Channel info */}
      <div className="mt-4 flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-bold text-foreground md:text-2xl">{channel.name}</h1>
          {category && <Badge variant="secondary">{category.name}</Badge>}
          {isAdmin && (
            <Button
              size="sm"
              variant="outline"
              className="ml-auto gap-1 border-primary/30 text-primary hover:bg-primary/10"
              onClick={() => setEditOpen(true)}
            >
              <Pencil className="h-3.5 w-3.5" />
              Editar
            </Button>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{channel.description}</p>
      </div>

      {/* Related channels */}
      {relatedChannels.length > 0 && (
        <div className="mt-8">
          <h2 className="mb-4 text-lg font-semibold text-foreground">Canales relacionados</h2>
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {relatedChannels.map((ch) => (
              <ChannelCard key={ch.id} channel={ch} />
            ))}
          </div>
        </div>
      )}

      {/* Edit dialog for admin */}
      {editOpen && (
        <ChannelFormDialog
          channel={channel}
          open={editOpen}
          onOpenChange={setEditOpen}
          onSaved={() => {
            setEditOpen(false)
            setRefreshKey((k) => k + 1)
          }}
        />
      )}
    </div>
  )
}
