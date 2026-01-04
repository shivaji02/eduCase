# 🛸 Rick & Morty Character Browser

A sleek React Native app to explore characters from the Rick & Morty universe. Built with love for interdimensional adventures!

![React Native](https://img.shields.io/badge/React_Native-0.73-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?logo=typescript)
![Redux](https://img.shields.io/badge/Redux_Toolkit-2.0-764ABC?logo=redux)

---

## ✨ What Can You Do?

| Feature | Description |
|---------|-------------|
| 🔍 **Browse Characters** | Scroll through all 800+ Rick & Morty characters |
| 🔎 **Search** | Find your favorite character by name instantly |
| ⭐ **Favorites** | Save characters you love - they're stored locally! |
| 📱 **Offline Mode** | Cached data so you can browse without internet |
| ♾️ **Infinite Scroll** | Keep scrolling, we'll keep loading |
| 🔄 **Pull to Refresh** | Swipe down to get the latest data |

---

## 🚀 Getting Started

### Prerequisites

Make sure you have these installed:
- Node.js 18+
- React Native CLI
- Android Studio (for Android) or Xcode (for iOS)
- An emulator or physical device

### Installation

```bash
# Clone the repo
git clone <your-repo-url>
cd eduCase

# Install dependencies
npm install

# For iOS (Mac only)
cd ios && pod install && cd ..
```

### Running the App

```bash
# Start Metro bundler
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios
```

---

## 📁 Project Structure

```
src/
├── components/       # Reusable UI components
│   └── CharacterCard.tsx
├── screens/          # App screens
│   ├── HomeScreen.tsx
│   ├── DetailScreen.tsx
│   └── FavoritesScreen.tsx
├── store/            # Redux state management
│   └── slices/
│       ├── charactersSlice.ts
│       ├── favoritesSlice.ts
│       └── searchSlice.ts
├── services/         # API & storage services
│   ├── api.ts
│   └── storage.ts
├── hooks/            # Custom React hooks
│   ├── useDebounce.ts
│   ├── usePersistence.ts
│   └── useAppLifecycle.ts
├── constants/        # App constants & theme
├── navigation/       # Navigation setup
└── types/            # TypeScript definitions
```

---

## 🎨 Tech Stack

- **React Native 0.73** - Cross-platform mobile framework
- **TypeScript** - Type safety for better DX
- **Redux Toolkit** - State management made simple
- **React Navigation** - Smooth screen transitions
- **AsyncStorage** - Persistent local storage
- **Rick & Morty API** - The data source for all things Rick & Morty

---

## 📋 Development Checklist

### ✅ Completed Features

- [x] Project setup with React Native 0.73
- [x] TypeScript configuration
- [x] Redux store with typed hooks
- [x] API service for Rick & Morty API
- [x] Character list with grid layout
- [x] Infinite scroll pagination
- [x] Pull-to-refresh functionality
- [x] Search with debounced input
- [x] Character detail screen
- [x] Favorites system with local persistence
- [x] App lifecycle handling (background/foreground)
- [x] Offline caching for characters
- [x] Dark theme UI
- [x] Android build configuration
- [x] iOS build configuration

### 🔮 Future Enhancements

- [ ] Episode details screen
- [ ] Filter by status (Alive/Dead/Unknown)
- [ ] Filter by species
- [ ] Location details
- [ ] Animated transitions
- [ ] Unit tests
- [ ] E2E tests with Detox
- [ ] App icon and splash screen
- [ ] Push notifications for new episodes

---

## 🌐 API Reference

This app uses the [Rick & Morty API](https://rickandmortyapi.com/) - a free REST API with data about all characters, locations, and episodes.

**Base URL:** `https://rickandmortyapi.com/api`

**Endpoints used:**
- `GET /character` - List all characters (paginated)
- `GET /character?name={query}` - Search characters by name
- `GET /character/{id}` - Get single character details

---

## 🎯 Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start Metro bundler |
| `npm run android` | Run on Android device/emulator |
| `npm run ios` | Run on iOS simulator |
| `npm run lint` | Run ESLint |
| `npm test` | Run Jest tests |
| `npm run clean` | Clean native build caches |

---

## 🤝 Contributing

1. Fork it
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the MIT License.

---

<p align="center">
  <i>Wubba Lubba Dub Dub! 🥒</i>
</p>

