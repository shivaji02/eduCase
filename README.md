# eduCase - React Native Assignment

> A Rick & Morty Character Browser built as a take-home assignment demonstrating proficiency in React Native, TypeScript, and modern mobile development practices.

---

## 📱 App Screenshots

<p align="center">
  <img src="screenshots/homeDark.png" width="180" alt="Home Dark"/>
  <img src="screenshots/lightHome.png" width="180" alt="Home Light"/>
  <img src="screenshots/search.png" width="180" alt="Search"/>
  <img src="screenshots/fav.png" width="180" alt="Favorites"/>
</p>

---

## ✅ Assignment Requirements Completed

| Requirement | Status | Implementation |
|-------------|--------|----------------|
| Fetch & display characters | ✅ | Rick & Morty API integration |
| Pagination / Infinite scroll | ✅ | FlatList with onEndReached |
| Search functionality | ✅ | Debounced search with API |
| Favorites (local storage) | ✅ | AsyncStorage persistence |
| Character detail view | ✅ | Dedicated detail screen |
| Clean architecture | ✅ | Redux Toolkit + TypeScript |
| Dark/Light theme | ✅ | Theme toggle with persistence |
| Offline support | ✅ | Character caching |

---

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| React Native 0.73 | Cross-platform framework |
| TypeScript | Type safety |
| Redux Toolkit | State management |
| React Navigation | Navigation |
| AsyncStorage | Local persistence |

---

## 📂 Project Structure

```
src/
├── components/        # Reusable UI components
│   └── CharacterCard.tsx
├── screens/           # App screens
│   ├── HomeScreen.tsx
│   ├── DetailScreen.tsx
│   └── FavoritesScreen.tsx
├── store/             # Redux store
│   └── slices/
│       ├── charactersSlice.ts
│       ├── searchSlice.ts
│       ├── favoritesSlice.ts
│       └── themeSlice.ts
├── services/          # API & storage
│   ├── api.ts
│   └── storage.ts
├── hooks/             # Custom hooks
│   ├── useTheme.ts
│   ├── useDebounce.ts
│   └── usePersistence.ts
├── constants/         # Config & theme colors
├── navigation/        # Navigation setup
└── types/             # TypeScript definitions
```

---

## 🚀 How to Run

```bash
# Clone the repository
git clone https://github.com/shivaji02/eduCase.git
cd eduCase

# Install dependencies
npm install

# For iOS
cd ios && pod install && cd ..

# Run on Android
npm run android

# Run on iOS
npm run ios
```

---

## 🎯 Key Features Implemented

### 1. Character Browsing
- Grid layout with character cards
- Shows name, status, species, and location
- Visual status indicator (Alive/Dead/Unknown)

### 2. Search
- Real-time search with 400ms debounce
- Searches by character name
- Clear button to reset

### 3. Favorites
- Add/remove characters from favorites
- Persisted to local storage
- Dedicated favorites screen
- Badge showing favorite count

### 4. Theme Support
- Dark and Light mode
- Toggle button in header
- Theme preference saved locally

### 5. Performance
- Memoized components
- Optimized FlatList
- Cached API responses

---

## 📡 API

Uses the public [Rick & Morty API](https://rickandmortyapi.com/api)

**Endpoints used:**
- `GET /character` - List characters
- `GET /character?name=` - Search
- `GET /character/{id}` - Single character

---

## 👤 Author

**Shivaji**

---

## 📄 License

This project was created as an assignment submission.
