import { featuredAlbum } from '../data/mockData'

export default function FeaturedCard() {
  return (
    <section className="px-5 flex flex-col gap-3">
      <span className="text-[11px] font-semibold tracking-widest text-text-secondary">
        {featuredAlbum.subtitle}
      </span>
      <div className="relative w-full h-[220px] rounded-2xl overflow-hidden">
        <img
          src={featuredAlbum.artwork}
          alt={featuredAlbum.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-0 left-0 p-4 flex flex-col gap-0.5">
          <span className="text-[13px] font-medium text-white/80">
            {featuredAlbum.artist}
          </span>
          <span className="text-[22px] font-bold tracking-tight leading-tight">
            {featuredAlbum.title}
          </span>
        </div>
      </div>
    </section>
  )
}
