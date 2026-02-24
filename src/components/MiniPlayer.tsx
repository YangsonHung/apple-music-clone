import { Play, Pause, SkipForward } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePlayer } from '../context/PlayerContext'

export default function MiniPlayer() {
  const { currentSong, isPlaying, progress, togglePlay, nextSong } = usePlayer()

  return (
    <div className="shrink-0 border-t border-divider/25 bg-card-translucent backdrop-blur-xl">
      {/* Progress bar */}
      <div className="h-[2px] w-full bg-divider">
        <motion.div
          className="h-full bg-accent"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3, ease: 'linear' }}
        />
      </div>

      {/* Content */}
      <div className="flex items-center gap-3 px-3 py-2">
        <img
          src={currentSong.artwork}
          alt={currentSong.title}
          className="w-12 h-12 rounded-lg object-cover shrink-0"
        />

        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold truncate">{currentSong.title}</p>
          <p className="text-xs text-text-secondary truncate">{currentSong.artist}</p>
        </div>

        <button
          onClick={togglePlay}
          className="p-1 active:scale-90 transition-transform"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={isPlaying ? 'pause' : 'play'}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              {isPlaying ? <Pause size={28} fill="white" /> : <Play size={28} fill="white" />}
            </motion.div>
          </AnimatePresence>
        </button>

        <button
          onClick={nextSong}
          className="p-1 active:scale-90 transition-transform"
        >
          <SkipForward size={24} fill="white" />
        </button>
      </div>
    </div>
  )
}
