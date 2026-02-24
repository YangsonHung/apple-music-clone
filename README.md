# Apple Music Clone

**English** | [中文](README.zh-CN.md)

A pixel-perfect Apple Music mobile UI clone built with React, TypeScript, and Tailwind CSS. Features interactive playback controls, smooth animations, and a faithful recreation of the "Listen Now" screen.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.2-06B6D4?logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)

## Features

- **Listen Now** screen with featured album, recently played, and top picks sections
- **Mini Player** with play/pause toggle, skip forward, and animated progress bar
- **Tab Bar** navigation with active state highlight and spring animations
- **Horizontal Scroll** for album card carousels with touch/mouse support
- **Backdrop Blur** glass-morphism effect on mini player and tab bar
- **Dark Theme** matching Apple Music's signature black aesthetic
- **Fully Local** — all album artwork stored locally, no external API dependencies

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + TypeScript |
| Build Tool | Vite 7 |
| Styling | Tailwind CSS 4 |
| Icons | Lucide React |
| Animation | Framer Motion |
| Package Manager | pnpm |

## Getting Started

```bash
# Clone the repository
git clone git@github.com:YangsonHung/apple-music-clone.git
cd apple-music-clone

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
src/
├── components/
│   ├── StatusBar.tsx         # iOS-style status bar
│   ├── Header.tsx            # "Listen Now" title + avatar
│   ├── FeaturedCard.tsx      # Hero album artwork card
│   ├── AlbumCard.tsx         # Reusable album card component
│   ├── HorizontalScroll.tsx  # Horizontal scroll section wrapper
│   ├── MiniPlayer.tsx        # Bottom mini player with controls
│   └── TabBar.tsx            # Bottom tab bar navigation
├── context/
│   └── PlayerContext.tsx     # Global playback state management
├── data/
│   └── mockData.ts           # Album & song mock data
├── App.tsx                   # Root layout
├── main.tsx                  # Entry point
└── index.css                 # Tailwind + global styles
```

## Design Reference

The UI design was prototyped using [Pencil](https://pencil.dev/) — an MCP-powered design canvas integrated into Cursor IDE. The design file (`pencil-new.pen`) is included in the repository.

## License

MIT
