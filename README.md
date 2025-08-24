# MovieAppSample

> **Built by Eric** - A passionate developer who loves creating clean, modern mobile applications with React Native. This project showcases best practices in mobile development, responsive design, and user experience.

A modern React Native movie app with clean architecture, responsive design, and comprehensive error handling.

## 🎬 Features

- **Movie Discovery**: Browse popular, now playing, and upcoming movies
- **Search**: Real-time movie search with filtering
- **Movie Details**: Complete movie info, cast, crew, and recommendations
- **Watchlist**: Add/remove movies with persistent storage
- **Responsive Design**: Adapts to all device sizes
- **Dark/Light Theme**: Automatic theme switching
- **Toast Notifications**: User-friendly error handling

## 🛠 Tech Stack

- **React Native 0.81.0** + **TypeScript 5.8.3**
- **React Query** - Server state management
- **Zustand** - Client state management
- **React Navigation 7.x** - Navigation
- **Unistyles** - Responsive styling
- **MMKV** - High-performance storage
- **FlashList** - Optimized list rendering

## 🚀 Quick Start

### Prerequisites
- Node.js >= 18
- Bun (recommended) or npm
- React Native CLI
- iOS Simulator (macOS) or Android Emulator
- TMDB API Key

### Setup
```bash
# Clone and install
git clone <repository-url>
cd MovieAppSample
bun install

# Configure environment
cp env.example .env
# Add your TMDB_API_KEY to .env

# Run
bun start
npx pod-install
bun ios     # iOS
bun android # Android
```

## 📁 Structure

```
src/
├── components/     # UI components (business, layout, ui)
├── hooks/         # Custom hooks (useMovies, useTheme, etc.)
├── screens/       # Screen components (Home, Details, Watchlist)
├── services/      # API services
├── store/         # Zustand state management
├── types/         # TypeScript types
└── utils/         # Utilities (toast, sorting)
```

## 🎨 Design

- **Responsive**: Compact (<375px), Standard (375-414px), Expanded (≥414px)
- **Theme System**: Light/dark themes with design tokens
- **Component Library**: Typography, buttons, cards, inputs, icons

## 🔧 API

- **TMDB API**: Movie data, search, details, recommendations
- **Error Handling**: Toast notifications for network/API errors
- **Caching**: React Query for offline support

## 📱 Key Features

- **Infinite Scrolling**: Smooth pagination
- **Pull-to-Refresh**: Data refresh
- **Search**: Real-time with debouncing
- **Sorting**: Alphabetical, rating, release date
- **Performance**: Optimized rendering and images

## 🧪 Testing

```bash
bun test
bun test --coverage
```

## 📄 License

MIT License

---

**Built with React Native and modern web technologies**
