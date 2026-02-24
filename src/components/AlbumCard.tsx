import type { Album } from '../data/mockData'

interface AlbumCardProps {
  album: Album
  size?: number
}

export default function AlbumCard({ album, size = 150 }: AlbumCardProps) {
  return (
    <div className="flex flex-col gap-2 shrink-0" style={{ width: size }}>
      <div
        className="rounded-[10px] overflow-hidden bg-card"
        style={{ width: size, height: size }}
      >
        <img
          src={album.artwork}
          alt={album.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="flex flex-col gap-0.5">
        <span className="text-[13px] font-medium truncate">{album.title}</span>
        <span className="text-[12px] text-text-secondary truncate">{album.artist}</span>
      </div>
    </div>
  )
}
