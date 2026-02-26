"use client"

import { useMemo } from "react"
import { cn } from "@/lib/utils"

interface PasswordStrengthProps {
  password: string
}

const checks = [
  { label: "Min. 8 caracteres", test: (p: string) => p.length >= 8 },
  { label: "Una mayuscula", test: (p: string) => /[A-Z]/.test(p) },
  { label: "Una minuscula", test: (p: string) => /[a-z]/.test(p) },
  { label: "Un numero", test: (p: string) => /[0-9]/.test(p) },
  { label: "Un caracter especial", test: (p: string) => /[!@#$%^&*(),.?":{}|<>]/.test(p) },
]

export function PasswordStrength({ password }: PasswordStrengthProps) {
  const results = useMemo(() => checks.map((c) => ({ ...c, passed: c.test(password) })), [password])
  const passed = results.filter((r) => r.passed).length
  const strength = passed === 0 ? 0 : passed <= 2 ? 1 : passed <= 4 ? 2 : 3
  const labels = ["", "Debil", "Media", "Fuerte"]
  const colors = ["", "bg-destructive", "bg-yellow-500", "bg-emerald-500"]

  if (!password) return null

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-1">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className={cn(
              "h-1.5 flex-1 rounded-full transition-colors",
              strength >= i ? colors[strength] : "bg-muted"
            )}
          />
        ))}
      </div>
      <p className={cn("text-xs", strength <= 1 ? "text-destructive" : strength === 2 ? "text-yellow-500" : "text-emerald-500")}>
        {labels[strength]}
      </p>
      <ul className="flex flex-col gap-1">
        {results.map((r) => (
          <li
            key={r.label}
            className={cn("text-xs flex items-center gap-1.5", r.passed ? "text-emerald-500" : "text-muted-foreground")}
          >
            <span className={cn("inline-block h-1 w-1 rounded-full", r.passed ? "bg-emerald-500" : "bg-muted-foreground")} />
            {r.label}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function isPasswordStrong(password: string): boolean {
  return checks.every((c) => c.test(password))
}
