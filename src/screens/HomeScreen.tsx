import React, {useEffect, useCallback, useState, useMemo} from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  Keyboard,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useAppDispatch, useAppSelector} from '../store';
import {fetchCharacters, refreshCharacters} from '../store/slices/charactersSlice';
import {searchCharacters, setSearchQuery, clearSearch} from '../store/slices/searchSlice';
import {CharacterCard} from '../components/CharacterCard';
import {useDebounce, useTheme} from '../hooks';
import {Character, RootStackParamList} from '../types';
import {STATUS_COLORS} from '../constants';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useAppDispatch();
  const {colors, isDark, toggle} = useTheme();

  // Redux state
  const {
    items: characters,
    status: charactersStatus,
    hasMore,
    currentPage,
  } = useAppSelector(state => state.characters);

  const {
    query: searchQuery,
    results: searchResults,
    status: searchStatus,
    hasMore: searchHasMore,
    currentPage: searchCurrentPage,
  } = useAppSelector(state => state.search);

  const favorites = useAppSelector(state => state.favorites.items);

  // Local state
  const [localQuery, setLocalQuery] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Debounce search query
  const debouncedQuery = useDebounce(localQuery, 400);

  // Determine which data to show
  const isSearching = debouncedQuery.length > 0;
  const displayData = isSearching ? searchResults : characters;
  const isLoading = isSearching
    ? searchStatus === 'loading'
    : charactersStatus === 'loading';

  // Check if character is favorite
  const isFavorite = useCallback(
    (id: number) => favorites.some(fav => fav.id === id),
    [favorites],
  );

  // Dynamic styles based on theme
  const styles = useMemo(() => createStyles(colors), [colors]);

  // Initial fetch
  useEffect(() => {
    if (characters.length === 0 && charactersStatus === 'idle') {
      dispatch(fetchCharacters(1));
    }
  }, [dispatch, characters.length, charactersStatus]);

  // Handle search query changes
  useEffect(() => {
    if (debouncedQuery.length > 0) {
      dispatch(setSearchQuery(debouncedQuery));
      dispatch(searchCharacters({query: debouncedQuery, page: 1}));
    } else {
      dispatch(clearSearch());
    }
  }, [debouncedQuery, dispatch]);

  // Handle character press
  const handleCharacterPress = useCallback(
    (character: Character) => {
      Keyboard.dismiss();
      navigation.navigate('Detail', {character});
    },
    [navigation],
  );

  // Handle favorites button press
  const handleFavoritesPress = useCallback(() => {
    navigation.navigate('Favorites');
  }, [navigation]);

  // Handle load more (infinite scroll)
  const handleLoadMore = useCallback(() => {
    if (isSearching) {
      if (searchStatus !== 'loading' && searchHasMore) {
        dispatch(
          searchCharacters({query: debouncedQuery, page: searchCurrentPage + 1}),
        );
      }
    } else {
      if (charactersStatus !== 'loading' && hasMore) {
        dispatch(fetchCharacters(currentPage + 1));
      }
    }
  }, [
    isSearching,
    searchStatus,
    searchHasMore,
    debouncedQuery,
    searchCurrentPage,
    charactersStatus,
    hasMore,
    currentPage,
    dispatch,
  ]);

  // Handle refresh
  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    if (isSearching) {
      await dispatch(searchCharacters({query: debouncedQuery, page: 1}));
    } else {
      await dispatch(refreshCharacters());
    }
    setIsRefreshing(false);
  }, [dispatch, isSearching, debouncedQuery]);

  // Clear search
  const handleClearSearch = useCallback(() => {
    setLocalQuery('');
    dispatch(clearSearch());
    Keyboard.dismiss();
  }, [dispatch]);

  // Render character card
  const renderItem = useCallback(
    ({item}: {item: Character}) => (
      <CharacterCard
        character={item}
        onPress={handleCharacterPress}
        isFavorite={isFavorite(item.id)}
      />
    ),
    [handleCharacterPress, isFavorite],
  );

  // Render footer (loading indicator for pagination)
  const renderFooter = () => {
    if (
      (isSearching && searchStatus === 'loading' && searchResults.length > 0) ||
      (!isSearching && charactersStatus === 'loading' && characters.length > 0)
    ) {
      return (
        <View style={styles.footerLoader}>
          <ActivityIndicator size="small" color={colors.highlight} />
        </View>
      );
    }
    return null;
  };

  // Render empty state
  const renderEmpty = () => {
    if (isLoading) {
      return (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={colors.highlight} />
          <Text style={styles.loadingText}>Loading characters...</Text>
        </View>
      );
    }

    if (isSearching && searchResults.length === 0) {
      return (
        <View style={styles.centerContainer}>
          <Text style={styles.emptyIcon}>🔍</Text>
          <Text style={styles.emptyTitle}>No results found</Text>
          <Text style={styles.emptySubtitle}>
            Try a different search term
          </Text>
        </View>
      );
    }

    return null;
  };

  const keyExtractor = useCallback((item: Character) => item.id.toString(), []);

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search characters..."
            placeholderTextColor={colors.textSecondary}
            value={localQuery}
            onChangeText={setLocalQuery}
            returnKeyType="search"
            autoCorrect={false}
            autoCapitalize="none"
          />
          {localQuery.length > 0 && (
            <TouchableOpacity
              onPress={handleClearSearch}
              style={styles.clearButton}>
              <Text style={styles.clearButtonText}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
        
        {/* Theme Toggle */}
        <TouchableOpacity
          style={styles.themeButton}
          onPress={toggle}>
          <Text style={styles.themeIcon}>{isDark ? '☀️' : '🌙'}</Text>
        </TouchableOpacity>
        
        {/* Favorites Button */}
        <TouchableOpacity
          style={styles.favoritesButton}
          onPress={handleFavoritesPress}>
          <Text style={styles.favoritesIcon}>★</Text>
          {favorites.length > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{favorites.length}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Character List */}
      <FlatList
        data={displayData}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={renderEmpty}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            tintColor={colors.highlight}
            colors={[colors.highlight]}
          />
        }
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        windowSize={10}
        initialNumToRender={10}
      />
    </View>
  );
};

const createStyles = (colors: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    searchContainer: {
      flexDirection: 'row',
      paddingHorizontal: 16,
      paddingVertical: 12,
      backgroundColor: colors.primary,
      alignItems: 'center',
      gap: 10,
    },
    searchInputContainer: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.secondary,
      borderRadius: 12,
      paddingHorizontal: 12,
      height: 44,
    },
    searchIcon: {
      fontSize: 16,
      marginRight: 8,
    },
    searchInput: {
      flex: 1,
      color: colors.text,
      fontSize: 16,
      height: '100%',
    },
    clearButton: {
      padding: 4,
    },
    clearButtonText: {
      color: colors.textSecondary,
      fontSize: 16,
    },
    themeButton: {
      width: 44,
      height: 44,
      borderRadius: 12,
      backgroundColor: colors.secondary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    themeIcon: {
      fontSize: 20,
    },
    favoritesButton: {
      width: 44,
      height: 44,
      borderRadius: 12,
      backgroundColor: colors.highlight,
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
    },
    favoritesIcon: {
      color: '#fff',
      fontSize: 20,
    },
    badge: {
      position: 'absolute',
      top: -4,
      right: -4,
      backgroundColor: colors.success,
      borderRadius: 10,
      minWidth: 20,
      height: 20,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 4,
    },
    badgeText: {
      color: '#000',
      fontSize: 11,
      fontWeight: '700',
    },
    listContent: {
      padding: 16,
      paddingBottom: 32,
    },
    row: {
      justifyContent: 'space-between',
    },
    centerContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: 100,
    },
    loadingText: {
      color: colors.textSecondary,
      marginTop: 12,
      fontSize: 16,
    },
    emptyIcon: {
      fontSize: 48,
      marginBottom: 16,
    },
    emptyTitle: {
      fontSize: 20,
      fontWeight: '600',
      color: colors.text,
      marginBottom: 8,
    },
    emptySubtitle: {
      fontSize: 14,
      color: colors.textSecondary,
    },
    footerLoader: {
      paddingVertical: 20,
      alignItems: 'center',
    },
  });
