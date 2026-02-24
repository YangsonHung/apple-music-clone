import type { ReactNode } from 'react'

interface SectionProps {
  title: string
  children: ReactNode
}

export default function HorizontalScroll({ title, children }: SectionProps) {
  return (
    <section className="flex flex-col gap-3.5">
      <div className="flex items-center justify-between px-5">
        <h2 className="text-[22px] font-bold tracking-tight">{title}</h2>
        <button className="text-[15px] font-medium text-accent">See All</button>
      </div>
      <div className="flex gap-3 overflow-x-auto hide-scrollbar px-5">
        {children}
      </div>
    </section>
  )
}
