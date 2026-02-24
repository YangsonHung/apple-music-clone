import { createContext, useContext, useReducer, useCallback, useEffect, useRef, type ReactNode } from 'react'
import { playlist, type Song } from '../data/mockData'

interface PlayerState {
  currentSong: Song
  isPlaying: boolean
  progress: number
  queue: Song[]
}

type PlayerAction =
  | { type: 'TOGGLE_PLAY' }
  | { type: 'NEXT_SONG' }
  | { type: 'SET_SONG'; payload: Song }
  | { type: 'SET_PROGRESS'; payload: number }

const initialState: PlayerState = {
  currentSong: playlist[0],
  isPlaying: false,
  progress: 35,
  queue: playlist,
}

function playerReducer(state: PlayerState, action: PlayerAction): PlayerState {
  switch (action.type) {
    case 'TOGGLE_PLAY':
      return { ...state, isPlaying: !state.isPlaying }
    case 'NEXT_SONG': {
      const currentIndex = state.queue.findIndex(s => s.id === state.currentSong.id)
      const nextIndex = (currentIndex + 1) % state.queue.length
      return { ...state, currentSong: state.queue[nextIndex], progress: 0 }
    }
    case 'SET_SONG':
      return { ...state, currentSong: action.payload, isPlaying: true, progress: 0 }
    case 'SET_PROGRESS':
      return { ...state, progress: action.payload }
    default:
      return state
  }
}

interface PlayerContextValue extends PlayerState {
  togglePlay: () => void
  nextSong: () => void
  playSong: (song: Song) => void
}

const PlayerContext = createContext<PlayerContextValue | null>(null)

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(playerReducer, initialState)
  const animRef = useRef<number>(0)
  const lastTimeRef = useRef<number>(0)

  const togglePlay = useCallback(() => dispatch({ type: 'TOGGLE_PLAY' }), [])
  const nextSong = useCallback(() => dispatch({ type: 'NEXT_SONG' }), [])
  const playSong = useCallback((song: Song) => dispatch({ type: 'SET_SONG', payload: song }), [])

  useEffect(() => {
    if (!state.isPlaying) {
      cancelAnimationFrame(animRef.current)
      return
    }

    lastTimeRef.current = performance.now()

    const tick = (now: number) => {
      const delta = (now - lastTimeRef.current) / 1000
      lastTimeRef.current = now
      dispatch({
        type: 'SET_PROGRESS',
        payload: Math.min(state.progress + (delta / state.currentSong.duration) * 100, 100),
      })
      animRef.current = requestAnimationFrame(tick)
    }

    animRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(animRef.current)
  }, [state.isPlaying, state.progress, state.currentSong.duration])

  return (
    <PlayerContext.Provider value={{ ...state, togglePlay, nextSong, playSong }}>
      {children}
    </PlayerContext.Provider>
  )
}

export function usePlayer() {
  const ctx = useContext(PlayerContext)
  if (!ctx) throw new Error('usePlayer must be used within PlayerProvider')
  return ctx
}
