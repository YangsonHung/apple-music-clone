import { Signal, Wifi, BatteryFull } from 'lucide-react'

export default function StatusBar() {
  const now = new Date()
  const time = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`

  return (
    <div className="flex items-center justify-between px-6 pt-3.5 pb-0 h-[54px] shrink-0">
      <span className="text-base font-semibold">{time}</span>
      <div className="flex items-center gap-1.5">
        <Signal size={16} />
        <Wifi size={16} />
        <BatteryFull size={22} />
      </div>
    </div>
  )
}
