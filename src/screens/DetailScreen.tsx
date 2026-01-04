import React, {useCallback, useMemo} from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import {useRoute, RouteProp} from '@react-navigation/native';
import {useAppDispatch, useAppSelector} from '../store';
import {toggleFavorite} from '../store/slices/favoritesSlice';
import {useTheme} from '../hooks';
import {RootStackParamList} from '../types';
import {STATUS_COLORS} from '../constants';

type DetailRouteProp = RouteProp<RootStackParamList, 'Detail'>;

const {width} = Dimensions.get('window');

export const DetailScreen: React.FC = () => {
  const route = useRoute<DetailRouteProp>();
  const {character} = route.params;
  const dispatch = useAppDispatch();
  const {colors} = useTheme();

  const favorites = useAppSelector(state => state.favorites.items);
  const isFavorite = favorites.some(fav => fav.id === character.id);

  const styles = useMemo(() => createStyles(colors), [colors]);

  const handleToggleFavorite = useCallback(() => {
    dispatch(toggleFavorite(character));
  }, [dispatch, character]);

  const statusColor = STATUS_COLORS[character.status] || STATUS_COLORS.unknown;

  const InfoRow = ({label, value}: {label: string; value: string}) => (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}>
      {/* Character Image */}
      <View style={styles.imageContainer}>
        <Image
          source={{uri: character.image}}
          style={styles.image}
          resizeMode="cover"
        />
        <View style={styles.imageOverlay} />
        
        {/* Status Badge */}
        <View style={[styles.statusBadge, {backgroundColor: statusColor}]}>
          <Text style={styles.statusText}>{character.status}</Text>
        </View>
      </View>

      {/* Character Name */}
      <View style={styles.nameContainer}>
        <Text style={styles.name}>{character.name}</Text>
        <Text style={styles.species}>{character.species}</Text>
      </View>

      {/* Favorite Button */}
      <TouchableOpacity
        style={[
          styles.favoriteButton,
          isFavorite && styles.favoriteButtonActive,
        ]}
        onPress={handleToggleFavorite}
        activeOpacity={0.8}>
        <Text style={styles.favoriteIcon}>{isFavorite ? '★' : '☆'}</Text>
        <Text style={styles.favoriteText}>
          {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
        </Text>
      </TouchableOpacity>

      {/* Info Card */}
      <View style={styles.infoCard}>
        <Text style={styles.sectionTitle}>Character Info</Text>
        
        <InfoRow label="Gender" value={character.gender} />
        <InfoRow label="Species" value={character.species} />
        {character.type !== '' && (
          <InfoRow label="Type" value={character.type} />
        )}
        <InfoRow label="Status" value={character.status} />
      </View>

      {/* Origin Card */}
      <View style={styles.infoCard}>
        <Text style={styles.sectionTitle}>Origin</Text>
        <View style={styles.locationContainer}>
          <Text style={styles.locationIcon}>🌍</Text>
          <Text style={styles.locationName}>{character.origin.name}</Text>
        </View>
      </View>

      {/* Current Location Card */}
      <View style={styles.infoCard}>
        <Text style={styles.sectionTitle}>Last Known Location</Text>
        <View style={styles.locationContainer}>
          <Text style={styles.locationIcon}>📍</Text>
          <Text style={styles.locationName}>{character.location.name}</Text>
        </View>
      </View>

      {/* Episodes Card */}
      <View style={styles.infoCard}>
        <Text style={styles.sectionTitle}>Episodes</Text>
        <View style={styles.episodesContainer}>
          <Text style={styles.episodeCount}>{character.episode.length}</Text>
          <Text style={styles.episodeLabel}>
            episode{character.episode.length !== 1 ? 's' : ''}
          </Text>
        </View>
      </View>

      {/* Created Date */}
      <Text style={styles.createdDate}>
        Created: {new Date(character.created).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })}
      </Text>
    </ScrollView>
  );
};

const createStyles = (colors: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    contentContainer: {
      paddingBottom: 40,
    },
    imageContainer: {
      position: 'relative',
      width: width,
      height: width * 0.85,
    },
    image: {
      width: '100%',
      height: '100%',
      backgroundColor: colors.secondary,
    },
    imageOverlay: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: 100,
      backgroundColor: 'transparent',
    },
    statusBadge: {
      position: 'absolute',
      top: 16,
      right: 16,
      paddingHorizontal: 14,
      paddingVertical: 6,
      borderRadius: 20,
    },
    statusText: {
      color: '#fff',
      fontSize: 13,
      fontWeight: '700',
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    nameContainer: {
      paddingHorizontal: 20,
      paddingTop: 20,
      paddingBottom: 16,
    },
    name: {
      fontSize: 28,
      fontWeight: '700',
      color: colors.text,
      marginBottom: 4,
    },
    species: {
      fontSize: 16,
      color: colors.textSecondary,
      fontWeight: '500',
    },
    favoriteButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginHorizontal: 20,
      marginBottom: 24,
      paddingVertical: 14,
      borderRadius: 12,
      backgroundColor: colors.card,
      borderWidth: 2,
      borderColor: colors.border,
      gap: 8,
    },
    favoriteButtonActive: {
      backgroundColor: colors.highlight,
      borderColor: colors.highlight,
    },
    favoriteIcon: {
      fontSize: 22,
      color: colors.text,
    },
    favoriteText: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.text,
    },
    infoCard: {
      marginHorizontal: 20,
      marginBottom: 16,
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 20,
    },
    sectionTitle: {
      fontSize: 13,
      fontWeight: '700',
      color: colors.highlight,
      textTransform: 'uppercase',
      letterSpacing: 1,
      marginBottom: 16,
    },
    infoRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 10,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    infoLabel: {
      fontSize: 15,
      color: colors.textSecondary,
    },
    infoValue: {
      fontSize: 15,
      fontWeight: '600',
      color: colors.text,
    },
    locationContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },
    locationIcon: {
      fontSize: 24,
    },
    locationName: {
      fontSize: 16,
      color: colors.text,
      fontWeight: '500',
      flex: 1,
    },
    episodesContainer: {
      flexDirection: 'row',
      alignItems: 'baseline',
      gap: 6,
    },
    episodeCount: {
      fontSize: 36,
      fontWeight: '700',
      color: colors.highlight,
    },
    episodeLabel: {
      fontSize: 16,
      color: colors.textSecondary,
    },
    createdDate: {
      textAlign: 'center',
      color: colors.textSecondary,
      fontSize: 12,
      marginTop: 8,
    },
  });
