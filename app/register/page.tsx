"use client"

import { useState, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { createUser, getUserByEmail, getPlans, getPlanById } from "@/lib/data"
import { PasswordStrength, isPasswordStrong } from "@/components/password-strength"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tv, Eye, EyeOff, AlertCircle, Check, CreditCard } from "lucide-react"
import Link from "next/link"

function RegisterForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const planParam = searchParams.get("plan")

  const plans = getPlans()
  const [selectedPlanId, setSelectedPlanId] = useState(planParam || "plan-basico")
  const selectedPlan = getPlanById(selectedPlanId)

  const [step, setStep] = useState<"plan" | "account" | "payment">(planParam ? "account" : "plan")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleAccountNext = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!name.trim()) { setError("Ingresa tu nombre"); return }
    if (!email.trim()) { setError("Ingresa tu correo"); return }
    if (getUserByEmail(email)) { setError("Este correo ya esta registrado"); return }
    if (!isPasswordStrong(password)) { setError("La contrasena no cumple los requisitos de seguridad"); return }
    if (password !== confirmPassword) { setError("Las contrasenas no coinciden"); return }

    setStep("payment")
  }

  const handlePayment = () => {
    setLoading(true)
    // Simulated payment
    setTimeout(() => {
      createUser({
        email,
        password,
        name,
        paymentStatus: "active",
        planId: selectedPlanId,
      })
      router.push("/login?registered=1")
    }, 1500)
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-8">
      <div className="w-full max-w-lg">
        <div className="mb-8 flex flex-col items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <Tv className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">StreamTV</span>
          </Link>
          <p className="text-sm text-muted-foreground">Crea tu cuenta</p>
        </div>

        {/* Step indicator */}
        <div className="mb-8 flex items-center justify-center gap-2">
          {["plan", "account", "payment"].map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                step === s ? "bg-primary text-primary-foreground" :
                (s === "plan" && step !== "plan") || (s === "account" && step === "payment") ? "bg-primary/20 text-primary" :
                "bg-secondary text-muted-foreground"
              }`}>
                {(s === "plan" && step !== "plan") || (s === "account" && step === "payment") ? <Check className="h-4 w-4" /> : i + 1}
              </div>
              {i < 2 && <div className="h-px w-8 bg-border md:w-12" />}
            </div>
          ))}
        </div>

        {error && (
          <div className="mb-4 flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {error}
          </div>
        )}

        {/* Step 1: Select plan */}
        {step === "plan" && (
          <div className="flex flex-col gap-4">
            <h2 className="text-center text-xl font-bold text-foreground">Selecciona tu plan</h2>
            <div className="flex flex-col gap-3">
              {plans.map((plan) => (
                <button
                  key={plan.id}
                  onClick={() => setSelectedPlanId(plan.id)}
                  className={`flex items-center justify-between rounded-lg border p-4 text-left transition-all ${
                    selectedPlanId === plan.id
                      ? "border-primary bg-primary/5"
                      : "border-border bg-card hover:border-primary/50"
                  }`}
                >
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-foreground">{plan.name}</span>
                      {plan.badge && (
                        <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">{plan.badge}</span>
                      )}
                    </div>
                    <span className="text-sm text-muted-foreground">{plan.description}</span>
                  </div>
                  <span className="text-lg font-bold text-foreground">${plan.price}<span className="text-sm font-normal text-muted-foreground">/mes</span></span>
                </button>
              ))}
            </div>
            <Button onClick={() => setStep("account")} className="w-full" size="lg">
              Continuar
            </Button>
          </div>
        )}

        {/* Step 2: Account details */}
        {step === "account" && (
          <form onSubmit={handleAccountNext} className="flex flex-col gap-4">
            <h2 className="text-center text-xl font-bold text-foreground">Crea tu cuenta</h2>

            {selectedPlan && (
              <div className="rounded-lg border border-primary/30 bg-primary/5 p-3 text-center text-sm">
                <span className="text-muted-foreground">Plan seleccionado: </span>
                <span className="font-semibold text-primary">{selectedPlan.name} - ${selectedPlan.price}/mes</span>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <Label htmlFor="name">Nombre completo</Label>
              <Input id="name" placeholder="Tu nombre" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="email">Correo electronico</Label>
              <Input id="email" type="email" placeholder="tu@correo.com" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="password">Contrasena</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Crea una contrasena segura"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={showPassword ? "Ocultar" : "Mostrar"}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <PasswordStrength password={password} />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="confirm">Confirmar contrasena</Label>
              <Input
                id="confirm"
                type="password"
                placeholder="Repite tu contrasena"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
              {confirmPassword && password !== confirmPassword && (
                <p className="text-xs text-destructive">Las contrasenas no coinciden</p>
              )}
            </div>

            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={() => setStep("plan")} className="flex-1">
                Atras
              </Button>
              <Button type="submit" className="flex-1">
                Continuar al Pago
              </Button>
            </div>
          </form>
        )}

        {/* Step 3: Payment */}
        {step === "payment" && (
          <div className="flex flex-col gap-6">
            <h2 className="text-center text-xl font-bold text-foreground">Confirmar Pago</h2>

            {selectedPlan && (
              <div className="rounded-lg border border-border bg-card p-4">
                <h3 className="font-semibold text-foreground">Resumen de compra</h3>
                <div className="mt-3 flex flex-col gap-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Plan</span>
                    <span className="text-foreground">{selectedPlan.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Precio mensual</span>
                    <span className="text-foreground">${selectedPlan.price}</span>
                  </div>
                  <div className="flex justify-between border-t border-border pt-2 font-semibold">
                    <span className="text-foreground">Total</span>
                    <span className="text-primary">${selectedPlan.price}/mes</span>
                  </div>
                </div>
              </div>
            )}

            <div className="rounded-lg border border-border bg-card p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-medium text-foreground">
                <CreditCard className="h-4 w-4 text-primary" />
                Datos de pago (demo)
              </div>
              <div className="flex flex-col gap-3">
                <Input placeholder="4242 4242 4242 4242" disabled />
                <div className="flex gap-3">
                  <Input placeholder="MM/AA" disabled className="flex-1" />
                  <Input placeholder="CVC" disabled className="w-24" />
                </div>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                {'Esto es una simulacion. No se realizara ningun cobro real.'}
              </p>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setStep("account")} className="flex-1">
                Atras
              </Button>
              <Button onClick={handlePayment} disabled={loading} className="flex-1">
                {loading ? "Procesando..." : "Confirmar Pago"}
              </Button>
            </div>
          </div>
        )}

        <div className="mt-6 text-center text-sm text-muted-foreground">
          {"Ya tienes cuenta? "}
          <Link href="/login" className="text-primary hover:underline">
            Inicia sesion
          </Link>
        </div>

        <div className="mt-3 text-center">
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function RegisterPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Tv className="h-8 w-8 animate-pulse text-primary" />
      </div>
    }>
      <RegisterForm />
    </Suspense>
  )
}
