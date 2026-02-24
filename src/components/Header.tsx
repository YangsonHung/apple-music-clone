import { User } from 'lucide-react'

export default function Header() {
  return (
    <div className="flex items-center justify-between px-6 pt-1 pb-3 shrink-0">
      <h1 className="text-[32px] font-bold tracking-tight">Listen Now</h1>
      <div className="w-9 h-9 rounded-full bg-gradient-to-b from-accent to-accent-light flex items-center justify-center">
        <User size={20} />
      </div>
    </div>
  )
}
