import React, {useCallback, useMemo} from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useAppDispatch, useAppSelector} from '../store';
import {clearFavorites} from '../store/slices/favoritesSlice';
import {CharacterCard} from '../components/CharacterCard';
import {useTheme} from '../hooks';
import {Character, RootStackParamList} from '../types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Favorites'>;

export const FavoritesScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useAppDispatch();
  const favorites = useAppSelector(state => state.favorites.items);
  const {colors} = useTheme();

  const styles = useMemo(() => createStyles(colors), [colors]);

  // Handle character press
  const handleCharacterPress = useCallback(
    (character: Character) => {
      navigation.navigate('Detail', {character});
    },
    [navigation],
  );

  // Handle clear all favorites
  const handleClearAll = useCallback(() => {
    Alert.alert(
      'Clear All Favorites',
      'Are you sure you want to remove all favorites? This action cannot be undone.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: () => dispatch(clearFavorites()),
        },
      ],
    );
  }, [dispatch]);

  // Render character card
  const renderItem = useCallback(
    ({item}: {item: Character}) => (
      <CharacterCard
        character={item}
        onPress={handleCharacterPress}
        isFavorite={true}
      />
    ),
    [handleCharacterPress],
  );

  const keyExtractor = useCallback((item: Character) => item.id.toString(), []);

  // Render empty state
  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>★</Text>
      <Text style={styles.emptyTitle}>No Favorites Yet</Text>
      <Text style={styles.emptySubtitle}>
        Start adding your favorite Rick & Morty characters!
      </Text>
      <TouchableOpacity
        style={styles.browseButton}
        onPress={() => navigation.goBack()}>
        <Text style={styles.browseButtonText}>Browse Characters</Text>
      </TouchableOpacity>
    </View>
  );

  // Render header
  const renderHeader = () => {
    if (favorites.length === 0) return null;

    return (
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          {favorites.length} Favorite{favorites.length !== 1 ? 's' : ''}
        </Text>
        <TouchableOpacity onPress={handleClearAll}>
          <Text style={styles.clearButton}>Clear All</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={favorites}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        numColumns={2}
        columnWrapperStyle={favorites.length > 0 ? styles.row : undefined}
        contentContainerStyle={[
          styles.listContent,
          favorites.length === 0 && styles.emptyListContent,
        ]}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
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
    listContent: {
      padding: 16,
      paddingBottom: 32,
    },
    emptyListContent: {
      flex: 1,
    },
    row: {
      justifyContent: 'space-between',
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 16,
      paddingHorizontal: 4,
    },
    headerTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.text,
    },
    clearButton: {
      fontSize: 14,
      color: colors.highlight,
      fontWeight: '600',
    },
    emptyContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 40,
    },
    emptyIcon: {
      fontSize: 72,
      color: colors.textSecondary,
      opacity: 0.5,
      marginBottom: 20,
    },
    emptyTitle: {
      fontSize: 24,
      fontWeight: '700',
      color: colors.text,
      marginBottom: 12,
      textAlign: 'center',
    },
    emptySubtitle: {
      fontSize: 16,
      color: colors.textSecondary,
      textAlign: 'center',
      lineHeight: 24,
      marginBottom: 32,
    },
    browseButton: {
      backgroundColor: colors.highlight,
      paddingHorizontal: 28,
      paddingVertical: 14,
      borderRadius: 12,
    },
    browseButtonText: {
      color: '#fff',
      fontSize: 16,
      fontWeight: '600',
    },
  });
