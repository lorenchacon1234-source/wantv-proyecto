"use client"

import { useState, useEffect } from "react"
import { type Channel, getCategories, createChannel, updateChannel } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"

interface ChannelFormDialogProps {
  channel?: Channel | null
  open: boolean
  onOpenChange?: (open: boolean) => void
  onClose?: () => void
  onSaved: () => void
}

export function ChannelFormDialog({ channel, open, onOpenChange, onClose, onSaved }: ChannelFormDialogProps) {
  const categories = getCategories()
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [categoryId, setCategoryId] = useState("")
  const [embedUrl, setEmbedUrl] = useState("")
  const [isActive, setIsActive] = useState(true)

  useEffect(() => {
    if (channel) {
      setName(channel.name)
      setDescription(channel.description)
      setCategoryId(channel.categoryId)
      setEmbedUrl(channel.embedUrl)
      setIsActive(channel.isActive)
    } else {
      setName("")
      setDescription("")
      setCategoryId("")
      setEmbedUrl("")
      setIsActive(true)
    }
  }, [channel, open])

  function handleClose() {
    if (onClose) onClose()
    if (onOpenChange) onOpenChange(false)
  }

  const handleSave = () => {
    if (!name || !categoryId || !embedUrl) return

    if (channel) {
      updateChannel(channel.id, { name, description, categoryId, embedUrl, isActive, thumbnailUrl: "" })
    } else {
      createChannel({ name, description, categoryId, embedUrl, thumbnailUrl: "", isActive })
    }
    onSaved()
    handleClose()
  }

  return (
    <Dialog open={open} onOpenChange={(val) => { if (!val) handleClose() }}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{channel ? "Editar Canal" : "Nuevo Canal"}</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-4 py-4">
          <div className="flex flex-col gap-2">
            <Label>Nombre</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nombre del canal" />
          </div>
          <div className="flex flex-col gap-2">
            <Label>Descripcion</Label>
            <Input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Breve descripcion" />
          </div>
          <div className="flex flex-col gap-2">
            <Label>Categoria</Label>
            <Select value={categoryId} onValueChange={setCategoryId}>
              <SelectTrigger>
                <SelectValue placeholder="Selecciona una categoria" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((c) => (
                  <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-2">
            <Label>URL de Embed</Label>
            <Input value={embedUrl} onChange={(e) => setEmbedUrl(e.target.value)} placeholder="https://www.youtube.com/embed/..." />
          </div>
          <div className="flex items-center gap-2">
            <Switch checked={isActive} onCheckedChange={setIsActive} id="active" />
            <Label htmlFor="active">Canal activo</Label>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={handleClose}>Cancelar</Button>
          <Button onClick={handleSave} disabled={!name || !categoryId || !embedUrl}>
            {channel ? "Guardar Cambios" : "Crear Canal"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
