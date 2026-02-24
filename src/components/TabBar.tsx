import { Disc3, LayoutGrid, Radio, Library, Search } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState } from 'react'

const tabs = [
  { id: 'listen', label: 'Listen Now', icon: Disc3 },
  { id: 'browse', label: 'Browse', icon: LayoutGrid },
  { id: 'radio', label: 'Radio', icon: Radio },
  { id: 'library', label: 'Library', icon: Library },
  { id: 'search', label: 'Search', icon: Search },
] as const

export default function TabBar() {
  const [activeTab, setActiveTab] = useState('listen')

  return (
    <nav className="shrink-0 border-t border-divider bg-card-translucent backdrop-blur-xl px-0 pt-2 pb-7">
      <div className="flex justify-around items-start">
        {tabs.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id
          return (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className="flex flex-col items-center gap-1 w-[60px] relative"
            >
              <motion.div
                animate={{ scale: isActive ? 1 : 0.95 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              >
                <Icon
                  size={24}
                  className={isActive ? 'text-accent' : 'text-text-secondary'}
                  strokeWidth={isActive ? 2.2 : 1.8}
                />
              </motion.div>
              <span
                className={`text-[10px] ${
                  isActive ? 'font-semibold text-accent' : 'font-medium text-text-secondary'
                }`}
              >
                {label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
