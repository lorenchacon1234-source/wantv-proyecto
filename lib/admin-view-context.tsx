"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

interface AdminViewContextType {
  isAdminViewingAsUser: boolean
  setAdminViewingAsUser: (val: boolean) => void
}

const AdminViewContext = createContext<AdminViewContextType>({
  isAdminViewingAsUser: false,
  setAdminViewingAsUser: () => {},
})

export function AdminViewProvider({ children }: { children: ReactNode }) {
  const [isAdminViewingAsUser, setAdminViewingAsUser] = useState(false)

  return (
    <AdminViewContext.Provider value={{ isAdminViewingAsUser, setAdminViewingAsUser }}>
      {children}
    </AdminViewContext.Provider>
  )
}

export function useAdminView() {
  return useContext(AdminViewContext)
}
