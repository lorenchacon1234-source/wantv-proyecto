"use client"

// ============================================================
// Types
// ============================================================

export interface User {
  id: string
  email: string
  password: string
  name: string
  role: "admin" | "user"
  paymentStatus: "active" | "inactive" | "pending"
  planId: string | null
  createdAt: string
}

export interface Plan {
  id: string
  name: string
  price: number
  description: string
  categoryIds: string[]
  features: string[]
  badge?: string
}

export interface Category {
  id: string
  name: string
  slug: string
  icon: string
  description: string
  isActive: boolean
}

export interface Channel {
  id: string
  name: string
  description: string
  categoryId: string
  embedUrl: string
  thumbnailUrl: string
  isActive: boolean
}

// ============================================================
// Seed Data
// ============================================================

const SEED_CATEGORIES: Category[] = [
  { id: "cat-1", name: "Deportes", slug: "deportes", icon: "trophy", description: "Canales deportivos en vivo", isActive: true },
  { id: "cat-2", name: "Peliculas", slug: "peliculas", icon: "film", description: "Peliculas y cine", isActive: true },
  { id: "cat-3", name: "Noticias", slug: "noticias", icon: "newspaper", description: "Noticias 24/7", isActive: true },
  { id: "cat-4", name: "Entretenimiento", slug: "entretenimiento", icon: "sparkles", description: "Shows y variedades", isActive: true },
  { id: "cat-5", name: "Musica", slug: "musica", icon: "music", description: "Canales musicales", isActive: true },
  { id: "cat-6", name: "Infantil", slug: "infantil", icon: "baby", description: "Contenido para ninos", isActive: true },
]

const SEED_PLANS: Plan[] = [
  {
    id: "plan-basico",
    name: "Basico",
    price: 9.99,
    description: "Acceso a canales de noticias y entretenimiento",
    categoryIds: ["cat-3", "cat-4"],
    features: ["2 categorias", "Calidad HD", "1 dispositivo", "Soporte por email"],
  },
  {
    id: "plan-premium",
    name: "Premium",
    price: 19.99,
    description: "Deportes, musica, noticias y entretenimiento",
    categoryIds: ["cat-1", "cat-3", "cat-4", "cat-5"],
    features: ["4 categorias", "Calidad Full HD", "3 dispositivos", "Soporte prioritario"],
    badge: "Popular",
  },
  {
    id: "plan-vip",
    name: "VIP",
    price: 29.99,
    description: "Acceso completo a todas las categorias",
    categoryIds: ["cat-1", "cat-2", "cat-3", "cat-4", "cat-5", "cat-6"],
    features: ["Todas las categorias", "Calidad 4K", "5 dispositivos", "Soporte 24/7", "Sin anuncios"],
  },
]

const SEED_CHANNELS: Channel[] = [
  // Deportes
  { id: "ch-1", name: "ESPN Deportes", description: "Transmisiones deportivas en vivo", categoryId: "cat-1", embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", thumbnailUrl: "", isActive: true },
  { id: "ch-2", name: "Fox Sports", description: "Lo mejor del deporte mundial", categoryId: "cat-1", embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", thumbnailUrl: "", isActive: true },
  { id: "ch-3", name: "TUDN", description: "Futbol y mas deportes", categoryId: "cat-1", embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", thumbnailUrl: "", isActive: true },
  // Peliculas
  { id: "ch-4", name: "CineMax", description: "Peliculas de estreno", categoryId: "cat-2", embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", thumbnailUrl: "", isActive: true },
  { id: "ch-5", name: "Movie Central", description: "Clasicos del cine", categoryId: "cat-2", embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", thumbnailUrl: "", isActive: true },
  { id: "ch-6", name: "Film Zone", description: "Cine de accion y drama", categoryId: "cat-2", embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", thumbnailUrl: "", isActive: true },
  // Noticias
  { id: "ch-7", name: "CNN en Espanol", description: "Noticias internacionales", categoryId: "cat-3", embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", thumbnailUrl: "", isActive: true },
  { id: "ch-8", name: "Telenoticias", description: "Noticias nacionales 24/7", categoryId: "cat-3", embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", thumbnailUrl: "", isActive: true },
  { id: "ch-9", name: "BBC Mundo", description: "Noticias del mundo", categoryId: "cat-3", embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", thumbnailUrl: "", isActive: true },
  // Entretenimiento
  { id: "ch-10", name: "ShowTime", description: "Shows y variedades", categoryId: "cat-4", embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", thumbnailUrl: "", isActive: true },
  { id: "ch-11", name: "Comedy Plus", description: "Humor y comedia", categoryId: "cat-4", embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", thumbnailUrl: "", isActive: true },
  { id: "ch-12", name: "Reality TV", description: "Los mejores reality shows", categoryId: "cat-4", embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", thumbnailUrl: "", isActive: true },
  // Musica
  { id: "ch-13", name: "MTV Hits", description: "Musica del momento", categoryId: "cat-5", embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", thumbnailUrl: "", isActive: true },
  { id: "ch-14", name: "VH1 Latino", description: "Musica latina y mas", categoryId: "cat-5", embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", thumbnailUrl: "", isActive: true },
  { id: "ch-15", name: "HTV", description: "Videos musicales 24/7", categoryId: "cat-5", embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", thumbnailUrl: "", isActive: true },
  // Infantil
  { id: "ch-16", name: "Cartoon Network", description: "Caricaturas y animacion", categoryId: "cat-6", embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", thumbnailUrl: "", isActive: true },
  { id: "ch-17", name: "Disney Junior", description: "Contenido para los mas pequenos", categoryId: "cat-6", embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", thumbnailUrl: "", isActive: true },
  { id: "ch-18", name: "Nick Jr", description: "Aprender jugando", categoryId: "cat-6", embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", thumbnailUrl: "", isActive: true },
]

const SEED_USERS: User[] = [
  {
    id: "user-admin",
    email: "admin@iptv.com",
    password: "Admin123!",
    name: "Administrador",
    role: "admin",
    paymentStatus: "active",
    planId: "plan-vip",
    createdAt: "2025-01-01T00:00:00.000Z",
  },
  {
    id: "user-demo",
    email: "user@iptv.com",
    password: "User123!",
    name: "Usuario Demo",
    role: "user",
    paymentStatus: "active",
    planId: "plan-premium",
    createdAt: "2025-06-15T00:00:00.000Z",
  },
]

// ============================================================
// Storage Helpers
// ============================================================

const KEYS = {
  users: "iptv_users",
  categories: "iptv_categories",
  channels: "iptv_channels",
  plans: "iptv_plans",
  initialized: "iptv_initialized",
}

function getItem<T>(key: string, fallback: T[]): T[] {
  if (typeof window === "undefined") return fallback
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function setItem<T>(key: string, data: T[]) {
  if (typeof window === "undefined") return
  localStorage.setItem(key, JSON.stringify(data))
}

export function initializeData() {
  if (typeof window === "undefined") return
  if (localStorage.getItem(KEYS.initialized)) return
  setItem(KEYS.users, SEED_USERS)
  setItem(KEYS.categories, SEED_CATEGORIES)
  setItem(KEYS.channels, SEED_CHANNELS)
  setItem(KEYS.plans, SEED_PLANS)
  localStorage.setItem(KEYS.initialized, "true")
}

// ============================================================
// Plans
// ============================================================

export function getPlans(): Plan[] {
  return getItem<Plan>(KEYS.plans, SEED_PLANS)
}

export function getPlanById(id: string): Plan | undefined {
  return getPlans().find((p) => p.id === id)
}

// ============================================================
// Categories
// ============================================================

export function getCategories(): Category[] {
  return getItem<Category>(KEYS.categories, SEED_CATEGORIES)
}

export function getCategoryById(id: string): Category | undefined {
  return getCategories().find((c) => c.id === id)
}

export function toggleCategory(id: string): Category[] {
  const categories = getCategories().map((c) =>
    c.id === id ? { ...c, isActive: !c.isActive } : c
  )
  setItem(KEYS.categories, categories)
  return categories
}

// ============================================================
// Users
// ============================================================

export function getUsers(): User[] {
  return getItem<User>(KEYS.users, SEED_USERS)
}

export function getUserByEmail(email: string): User | undefined {
  return getUsers().find((u) => u.email.toLowerCase() === email.toLowerCase())
}

export function getUserById(id: string): User | undefined {
  return getUsers().find((u) => u.id === id)
}

export function createUser(data: Omit<User, "id" | "createdAt" | "role">): User {
  const users = getUsers()
  const newUser: User = {
    ...data,
    id: `user-${Date.now()}`,
    role: "user",
    createdAt: new Date().toISOString(),
  }
  users.push(newUser)
  setItem(KEYS.users, users)
  return newUser
}

export function updateUser(id: string, updates: Partial<User>): User | undefined {
  const users = getUsers()
  const idx = users.findIndex((u) => u.id === id)
  if (idx === -1) return undefined
  users[idx] = { ...users[idx], ...updates }
  setItem(KEYS.users, users)
  return users[idx]
}

export function deleteUser(id: string): boolean {
  const users = getUsers()
  const filtered = users.filter((u) => u.id !== id)
  if (filtered.length === users.length) return false
  setItem(KEYS.users, filtered)
  return true
}

// ============================================================
// Channels
// ============================================================

export function getChannels(): Channel[] {
  return getItem<Channel>(KEYS.channels, SEED_CHANNELS)
}

export function getChannelById(id: string): Channel | undefined {
  return getChannels().find((ch) => ch.id === id)
}

export function getChannelsByCategory(categoryId: string): Channel[] {
  return getChannels().filter((ch) => ch.categoryId === categoryId && ch.isActive)
}

export function createChannel(data: Omit<Channel, "id">): Channel {
  const channels = getChannels()
  const newChannel: Channel = { ...data, id: `ch-${Date.now()}` }
  channels.push(newChannel)
  setItem(KEYS.channels, channels)
  return newChannel
}

export function updateChannel(id: string, updates: Partial<Channel>): Channel | undefined {
  const channels = getChannels()
  const idx = channels.findIndex((ch) => ch.id === id)
  if (idx === -1) return undefined
  channels[idx] = { ...channels[idx], ...updates }
  setItem(KEYS.channels, channels)
  return channels[idx]
}

export function deleteChannel(id: string): boolean {
  const channels = getChannels()
  const filtered = channels.filter((ch) => ch.id !== id)
  if (filtered.length === channels.length) return false
  setItem(KEYS.channels, filtered)
  return true
}
