"use client"

interface EmbedPlayerProps {
  url: string
  title: string
}

export function EmbedPlayer({ url, title }: EmbedPlayerProps) {
  return (
    <div className="relative w-full overflow-hidden rounded-lg border border-border bg-secondary" style={{ paddingBottom: "56.25%" }}>
      <iframe
        src={url}
        title={title}
        className="absolute inset-0 h-full w-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  )
}
