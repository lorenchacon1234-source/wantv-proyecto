"use client"

import { useState, useMemo } from "react"
import { getChannels, getCategories, deleteChannel, type Channel } from "@/lib/data"
import { ChannelFormDialog } from "@/components/admin/channel-form-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Pencil, Trash2, Search } from "lucide-react"

export default function AdminChannelsPage() {
  const [refreshKey, setRefreshKey] = useState(0)
  const [search, setSearch] = useState("")
  const [filterCategory, setFilterCategory] = useState<string>("all")
  const [editChannel, setEditChannel] = useState<Channel | null>(null)
  const [showNew, setShowNew] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<Channel | null>(null)

  const categories = getCategories()
  const channels = useMemo(() => {
    return getChannels()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshKey])

  const filtered = useMemo(() => {
    let result = channels
    if (filterCategory !== "all") {
      result = result.filter((ch) => ch.categoryId === filterCategory)
    }
    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter((ch) => ch.name.toLowerCase().includes(q))
    }
    return result
  }, [channels, filterCategory, search])

  const getCategoryName = (id: string) => categories.find((c) => c.id === id)?.name || "Desconocida"

  const handleDelete = () => {
    if (!deleteTarget) return
    deleteChannel(deleteTarget.id)
    setDeleteTarget(null)
    setRefreshKey((k) => k + 1)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Gestion de Canales</h1>
          <p className="text-sm text-muted-foreground">{channels.length} canales en total</p>
        </div>
        <Button onClick={() => setShowNew(true)}>
          <Plus className="mr-1 h-4 w-4" />
          Nuevo Canal
        </Button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Buscar canal..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Select value={filterCategory} onValueChange={setFilterCategory}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Todas las categorias" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas las categorias</SelectItem>
            {categories.map((c) => (
              <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Desktop table */}
      <div className="hidden rounded-lg border border-border md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nombre</TableHead>
              <TableHead>Categoria</TableHead>
              <TableHead>URL Embed</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((ch) => (
              <TableRow key={ch.id}>
                <TableCell className="font-medium text-foreground">{ch.name}</TableCell>
                <TableCell>{getCategoryName(ch.categoryId)}</TableCell>
                <TableCell className="max-w-[200px] truncate text-muted-foreground text-xs">{ch.embedUrl}</TableCell>
                <TableCell>
                  <Badge variant={ch.isActive ? "default" : "secondary"} className={ch.isActive ? "bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20" : ""}>
                    {ch.isActive ? "Activo" : "Inactivo"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button variant="ghost" size="sm" onClick={() => setEditChannel(ch)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => setDeleteTarget(ch)} className="text-destructive hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="py-8 text-center text-muted-foreground">No se encontraron canales</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Mobile cards */}
      <div className="flex flex-col gap-3 md:hidden">
        {filtered.map((ch) => (
          <div key={ch.id} className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-start justify-between">
              <div className="flex flex-col gap-0.5">
                <p className="font-medium text-foreground">{ch.name}</p>
                <p className="text-sm text-muted-foreground">{getCategoryName(ch.categoryId)}</p>
              </div>
              <Badge variant={ch.isActive ? "default" : "secondary"} className={ch.isActive ? "bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20" : ""}>
                {ch.isActive ? "Activo" : "Inactivo"}
              </Badge>
            </div>
            <div className="mt-3 flex justify-end gap-1">
              <Button variant="ghost" size="sm" onClick={() => setEditChannel(ch)}>
                <Pencil className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setDeleteTarget(ch)} className="text-destructive hover:text-destructive">
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* New / Edit dialog */}
      <ChannelFormDialog
        channel={showNew ? null : editChannel}
        open={showNew || !!editChannel}
        onClose={() => { setShowNew(false); setEditChannel(null) }}
        onSaved={() => setRefreshKey((k) => k + 1)}
      />

      {/* Delete confirmation */}
      <AlertDialog open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Eliminar canal</AlertDialogTitle>
            <AlertDialogDescription>
              {"Estas seguro de eliminar "}{deleteTarget?.name}{"? Esta accion no se puede deshacer."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
