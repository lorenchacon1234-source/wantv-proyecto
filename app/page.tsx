"use client"

import { getPlans } from "@/lib/data"
import { PlanCard } from "@/components/plan-card"
import { Button } from "@/components/ui/button"
import { Tv, Zap, Shield, Smartphone } from "lucide-react"
import Link from "next/link"

export default function LandingPage() {
  const plans = getPlans()

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Tv className="h-6 w-6 text-primary" />
            <span className="text-lg font-bold text-foreground">StreamTV</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm">
                Iniciar Sesion
              </Button>
            </Link>
            <Link href="/register">
              <Button size="sm">Registrarse</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center px-4 py-20 text-center md:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        <div className="relative z-10 mx-auto max-w-3xl">
          <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground md:text-6xl">
            Tu television en vivo, donde quieras
          </h1>
          <p className="mt-4 text-pretty text-lg text-muted-foreground md:text-xl">
            Accede a cientos de canales en vivo organizados por categorias. Deportes, peliculas, noticias, entretenimiento y mucho mas.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href="#planes">
              <Button size="lg" className="text-base">
                Ver Planes
              </Button>
            </a>
            <Link href="/login">
              <Button variant="outline" size="lg" className="text-base">
                Ya tengo cuenta
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-border bg-card/50 px-4 py-16">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3">
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Zap className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground">Streaming en Vivo</h3>
            <p className="text-sm text-muted-foreground">Canales transmitiendo las 24 horas del dia, los 7 dias de la semana sin interrupciones.</p>
          </div>
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Smartphone className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground">Todos tus Dispositivos</h3>
            <p className="text-sm text-muted-foreground">Disfruta desde tu celular, tablet, computadora o smart TV. Instalable como app.</p>
          </div>
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground">Acceso Seguro</h3>
            <p className="text-sm text-muted-foreground">Tu cuenta protegida con contrasena segura. Solo contenido verificado y de calidad.</p>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section id="planes" className="px-4 py-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-foreground md:text-4xl">Elige tu plan</h2>
            <p className="mt-3 text-muted-foreground">Selecciona el plan que mejor se adapte a tus gustos. Cada plan incluye categorias especificas de canales.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {plans.map((plan) => (
              <PlanCard key={plan.id} plan={plan} featured={plan.badge === "Popular"} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-border bg-card/50 px-4 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-left">
          <div className="flex items-center gap-2">
            <Tv className="h-5 w-5 text-primary" />
            <span className="font-semibold text-foreground">StreamTV</span>
          </div>
          <p className="text-sm text-muted-foreground">
            {'StreamTV - Tu television en vivo, donde quieras.'}
          </p>
        </div>
      </footer>
    </div>
  )
}
