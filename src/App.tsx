import { PlayerProvider } from './context/PlayerContext'
import StatusBar from './components/StatusBar'
import Header from './components/Header'
import FeaturedCard from './components/FeaturedCard'
import AlbumCard from './components/AlbumCard'
import HorizontalScroll from './components/HorizontalScroll'
import MiniPlayer from './components/MiniPlayer'
import TabBar from './components/TabBar'
import { recentlyPlayed, topPicks } from './data/mockData'

export default function App() {
  return (
    <PlayerProvider>
      <div className="h-full flex flex-col bg-bg max-w-[430px] mx-auto relative">
        <StatusBar />
        <Header />

        {/* Scrollable content */}
        <main className="flex-1 min-h-0 overflow-y-auto hide-scrollbar pb-4">
          <div className="flex flex-col gap-7">
            <FeaturedCard />

            <HorizontalScroll title="Recently Played">
              {recentlyPlayed.map(album => (
                <AlbumCard key={album.id} album={album} />
              ))}
            </HorizontalScroll>

            <HorizontalScroll title="Top Picks For You">
              {topPicks.map(album => (
                <AlbumCard key={album.id} album={album} size={170} />
              ))}
            </HorizontalScroll>
          </div>
        </main>

        <MiniPlayer />
        <TabBar />
      </div>
    </PlayerProvider>
  )
}
