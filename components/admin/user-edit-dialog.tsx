"use client"

import { useState } from "react"
import { type User, updateUser, getPlans } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"

interface UserEditDialogProps {
  user: User | null
  open: boolean
  onClose: () => void
  onSaved: () => void
}

export function UserEditDialog({ user, open, onClose, onSaved }: UserEditDialogProps) {
  const plans = getPlans()
  const [paymentStatus, setPaymentStatus] = useState(user?.paymentStatus || "inactive")
  const [planId, setPlanId] = useState(user?.planId || "")

  // Sync when user changes
  if (user && paymentStatus !== user.paymentStatus && !open) {
    setPaymentStatus(user.paymentStatus)
    setPlanId(user.planId || "")
  }

  const handleSave = () => {
    if (!user) return
    updateUser(user.id, { paymentStatus, planId: planId || null })
    onSaved()
    onClose()
  }

  if (!user) return null

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Editar Usuario</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-4 py-4">
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium text-foreground">{user.name}</p>
            <p className="text-sm text-muted-foreground">{user.email}</p>
          </div>

          <div className="flex flex-col gap-2">
            <Label>Estado de Pago</Label>
            <Select value={paymentStatus} onValueChange={(v) => setPaymentStatus(v as User["paymentStatus"])}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Activo</SelectItem>
                <SelectItem value="inactive">Inactivo</SelectItem>
                <SelectItem value="pending">Pendiente</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <Label>Plan Asignado</Label>
            <Select value={planId} onValueChange={setPlanId}>
              <SelectTrigger>
                <SelectValue placeholder="Sin plan" />
              </SelectTrigger>
              <SelectContent>
                {plans.map((p) => (
                  <SelectItem key={p.id} value={p.id}>{p.name} - ${p.price}/mes</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancelar</Button>
          <Button onClick={handleSave}>Guardar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
