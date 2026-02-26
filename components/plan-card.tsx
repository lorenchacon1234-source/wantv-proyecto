"use client"

import { type Plan, getCategories } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Check } from "lucide-react"
import Link from "next/link"

interface PlanCardProps {
  plan: Plan
  featured?: boolean
}

export function PlanCard({ plan, featured = false }: PlanCardProps) {
  const allCategories = getCategories()
  const included = allCategories.filter((c) => plan.categoryIds.includes(c.id))

  return (
    <div
      className={cn(
        "relative flex flex-col rounded-xl border p-6 transition-all",
        featured
          ? "border-primary bg-primary/5 shadow-lg shadow-primary/10"
          : "border-border bg-card hover:border-primary/50"
      )}
    >
      {plan.badge && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-0.5 text-xs font-semibold text-primary-foreground">
          {plan.badge}
        </span>
      )}
      <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
      <div className="mt-4 flex items-baseline gap-1">
        <span className="text-4xl font-bold text-foreground">${plan.price}</span>
        <span className="text-sm text-muted-foreground">/mes</span>
      </div>
      <div className="mt-6 flex flex-col gap-2">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Categorias incluidas</p>
        <div className="flex flex-wrap gap-1.5">
          {included.map((cat) => (
            <span
              key={cat.id}
              className="rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground"
            >
              {cat.name}
            </span>
          ))}
        </div>
      </div>
      <ul className="mt-6 flex flex-1 flex-col gap-2">
        {plan.features.map((f) => (
          <li key={f} className="flex items-center gap-2 text-sm text-foreground">
            <Check className="h-4 w-4 shrink-0 text-primary" />
            {f}
          </li>
        ))}
      </ul>
      <Link href={`/register?plan=${plan.id}`} className="mt-6">
        <Button
          className={cn(
            "w-full",
            featured ? "" : "variant-outline"
          )}
          variant={featured ? "default" : "outline"}
          size="lg"
        >
          Elegir Plan
        </Button>
      </Link>
    </div>
  )
}
