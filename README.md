# Rick & Morty Character Browser

A simple React Native app to browse characters from the Rick & Morty universe.

Built this as a learning project to practice React Native, Redux Toolkit, and TypeScript.

## Screenshots

<p align="center">
  <img src="screenshots/home-dark.png" width="200" alt="Home Dark Mode"/>
  <img src="screenshots/home-light.png" width="200" alt="Home Light Mode"/>
  <img src="screenshots/detail.png" width="200" alt="Character Detail"/>
  <img src="screenshots/search.png" width="200" alt="Search"/>
  <img src="screenshots/favorites.png" width="200" alt="Favorites"/>
</p>

## Features

- Browse all Rick & Morty characters
- Search by name
- Add characters to favorites (saved locally)
- Dark/Light mode toggle
- Infinite scroll
- Pull to refresh
- Works offline (caches data)

## Tech Stack

- React Native 0.73
- TypeScript
- Redux Toolkit
- React Navigation
- AsyncStorage

## Getting Started

### Prerequisites

You'll need:
- Node.js 18+
- Android Studio or Xcode
- React Native CLI

### Installation

```bash
# clone and cd into the project
git clone <repo-url>
cd eduCase

# install deps
npm install

# ios only
cd ios && pod install && cd ..

# run it
npm run android
# or
npm run ios
```

## Project Structure

```
src/
├── components/     # UI components (CharacterCard)
├── screens/        # App screens (Home, Detail, Favorites)
├── store/          # Redux store and slices
├── services/       # API and storage
├── hooks/          # Custom hooks
├── constants/      # Colors, API config
├── navigation/     # Navigation setup
└── types/          # TypeScript types
```

## What I Learned

- Setting up Redux Toolkit with TypeScript
- Implementing infinite scroll with FlatList
- Persisting data with AsyncStorage
- Theme switching (light/dark mode)
- Debouncing search input
- React Navigation with typed routes

## TODO

- [ ] Add filter by status
- [ ] Episode details screen
- [ ] Better error handling
- [ ] Unit tests
- [ ] Custom app icon

## API

Uses the free [Rick & Morty API](https://rickandmortyapi.com/)

## License

MIT
