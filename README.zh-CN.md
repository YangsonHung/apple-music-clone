# Apple Music Clone

[English](README.md) | **中文**

基于 React、TypeScript 和 Tailwind CSS 构建的高还原度 Apple Music 移动端 UI 复刻项目。包含交互式播放控制、流畅动画，忠实再现了「立即收听」页面。

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.2-06B6D4?logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)

## 功能特性

- **立即收听** 页面，包含精选专辑、最近播放和为你推荐板块
- **迷你播放器** 支持播放/暂停切换、下一首跳转和动画进度条
- **标签栏导航** 带有选中高亮和弹簧动画效果
- **横向滚动** 专辑卡片轮播，支持触摸和鼠标滑动
- **毛玻璃效果** 迷你播放器和标签栏采用 backdrop-blur 磨砂效果
- **深色主题** 还原 Apple Music 标志性的纯黑风格
- **完全本地化** 所有专辑封面存储在本地，无外部 API 依赖

## 技术栈

| 层级 | 技术 |
|------|------|
| 前端框架 | React 19 + TypeScript |
| 构建工具 | Vite 7 |
| 样式方案 | Tailwind CSS 4 |
| 图标库 | Lucide React |
| 动画库 | Framer Motion |
| 包管理器 | pnpm |

## 快速开始

```bash
# 克隆仓库
git clone git@github.com:YangsonHung/apple-music-clone.git
cd apple-music-clone

# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev
```

在浏览器中打开 [http://localhost:5173](http://localhost:5173) 即可预览。

## 项目结构

```
src/
├── components/
│   ├── StatusBar.tsx         # iOS 风格状态栏
│   ├── Header.tsx            # 「立即收听」标题 + 头像
│   ├── FeaturedCard.tsx      # 精选专辑大图卡片
│   ├── AlbumCard.tsx         # 可复用的专辑卡片组件
│   ├── HorizontalScroll.tsx  # 横向滚动列表容器
│   ├── MiniPlayer.tsx        # 底部迷你播放器
│   └── TabBar.tsx            # 底部标签栏导航
├── context/
│   └── PlayerContext.tsx     # 全局播放状态管理
├── data/
│   └── mockData.ts           # 专辑和歌曲模拟数据
├── App.tsx                   # 根布局组件
├── main.tsx                  # 应用入口
└── index.css                 # Tailwind 入口 + 全局样式
```

## 设计参考

UI 设计使用 [Pencil](https://pencil.dev/) 完成 —— 一款集成在 Cursor IDE 中的 MCP 驱动设计画布工具。设计源文件（`pencil-new.pen`）已包含在仓库中。

## 许可证

MIT
