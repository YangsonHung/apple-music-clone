export interface Song {
  id: string
  title: string
  artist: string
  album: string
  artwork: string
  duration: number
}

export interface Album {
  id: string
  title: string
  artist: string
  artwork: string
  subtitle?: string
}

export const featuredAlbum: Album = {
  id: 'featured-1',
  title: 'The Tortured Poets Department',
  artist: 'Taylor Swift',
  artwork: '/images/featured.jpg',
  subtitle: 'NEW ALBUM',
}

export const recentlyPlayed: Album[] = [
  {
    id: 'recent-1',
    title: 'Chill Vibes',
    artist: 'Playlist',
    artwork: '/images/chill.jpg',
  },
  {
    id: 'recent-2',
    title: 'After Hours',
    artist: 'The Weeknd',
    artwork: '/images/afterhours.jpg',
  },
  {
    id: 'recent-3',
    title: 'Lover',
    artist: 'Taylor Swift',
    artwork: '/images/lover.jpg',
  },
  {
    id: 'recent-4',
    title: 'Future Nostalgia',
    artist: 'Dua Lipa',
    artwork: '/images/future.jpg',
  },
]

export const topPicks: Album[] = [
  {
    id: 'pick-1',
    title: 'New Music Daily',
    artist: 'Apple Music',
    artwork: '/images/newmusic.jpg',
  },
  {
    id: 'pick-2',
    title: 'Spatial Audio',
    artist: 'Immersive Sound',
    artwork: '/images/spatial.jpg',
  },
  {
    id: 'pick-3',
    title: 'R&B Now',
    artist: 'Apple Music',
    artwork: '/images/rnb.jpg',
  },
  {
    id: 'pick-4',
    title: 'Today\'s Hits',
    artist: 'Apple Music',
    artwork: '/images/hits.jpg',
  },
]

export const playlist: Song[] = [
  {
    id: 'song-1',
    title: 'Anti-Hero',
    artist: 'Taylor Swift',
    album: 'Midnights',
    artwork: '/images/antihero.jpg',
    duration: 200,
  },
  {
    id: 'song-2',
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    album: 'After Hours',
    artwork: '/images/afterhours.jpg',
    duration: 222,
  },
  {
    id: 'song-3',
    title: 'Levitating',
    artist: 'Dua Lipa',
    album: 'Future Nostalgia',
    artwork: '/images/future.jpg',
    duration: 203,
  },
  {
    id: 'song-4',
    title: 'Flowers',
    artist: 'Miley Cyrus',
    album: 'Endless Summer Vacation',
    artwork: '/images/lover.jpg',
    duration: 200,
  },
]
