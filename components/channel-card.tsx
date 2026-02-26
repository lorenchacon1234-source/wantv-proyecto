"use client"

import { type Channel, getCategoryById } from "@/lib/data"
import { Play, Tv } from "lucide-react"
import Link from "next/link"

interface ChannelCardProps {
  channel: Channel
}

export function ChannelCard({ channel }: ChannelCardProps) {
  const category = getCategoryById(channel.categoryId)

  return (
    <Link href={`/dashboard/channel/${channel.id}`}>
      <div className="group relative flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
        <div className="relative flex aspect-video items-center justify-center bg-secondary">
          <Tv className="h-12 w-12 text-muted-foreground/30" />
          <div className="absolute inset-0 flex items-center justify-center bg-background/0 opacity-0 transition-all group-hover:bg-background/60 group-hover:opacity-100">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Play className="h-5 w-5" />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-1 p-3">
          <h3 className="font-semibold text-foreground leading-tight">{channel.name}</h3>
          <p className="text-xs text-muted-foreground line-clamp-1">{channel.description}</p>
          {category && (
            <span className="mt-1 inline-block w-fit rounded bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
              {category.name}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
