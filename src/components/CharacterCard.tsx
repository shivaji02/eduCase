import React, {memo, useCallback, useMemo} from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import {Character} from '../types';
import {STATUS_COLORS} from '../constants';
import {useTheme} from '../hooks';

interface CharacterCardProps {
  character: Character;
  onPress: (character: Character) => void;
  isFavorite?: boolean;
}

const {width} = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

const CharacterCardComponent: React.FC<CharacterCardProps> = ({
  character,
  onPress,
  isFavorite = false,
}) => {
  const {colors} = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const handlePress = useCallback(() => {
    onPress(character);
  }, [character, onPress]);

  const statusColor = STATUS_COLORS[character.status] || STATUS_COLORS.unknown;

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={handlePress}
      activeOpacity={0.8}>
      <View style={styles.imageContainer}>
        <Image
          source={{uri: character.image}}
          style={styles.image}
          resizeMode="cover"
        />
        {isFavorite && (
          <View style={styles.favoriteIndicator}>
            <Text style={styles.favoriteIcon}>★</Text>
          </View>
        )}
      </View>
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>
          {character.name}
        </Text>
        <View style={styles.statusRow}>
          <View style={[styles.statusDot, {backgroundColor: statusColor}]} />
          <Text style={styles.status}>
            {character.status} - {character.species}
          </Text>
        </View>
        <Text style={styles.location} numberOfLines={1}>
          📍 {character.location.name}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

// Memoize to prevent unnecessary re-renders in FlatList
export const CharacterCard = memo(CharacterCardComponent);

const createStyles = (colors: any) =>
  StyleSheet.create({
    container: {
      width: CARD_WIDTH,
      backgroundColor: colors.card,
      borderRadius: 12,
      marginBottom: 16,
      overflow: 'hidden',
      elevation: 3,
      shadowColor: '#000',
      shadowOffset: {width: 0, height: 2},
      shadowOpacity: 0.15,
      shadowRadius: 4,
    },
    imageContainer: {
      position: 'relative',
    },
    image: {
      width: '100%',
      height: CARD_WIDTH,
      backgroundColor: colors.secondary,
    },
    favoriteIndicator: {
      position: 'absolute',
      top: 8,
      right: 8,
      backgroundColor: colors.highlight,
      borderRadius: 12,
      width: 24,
      height: 24,
      alignItems: 'center',
      justifyContent: 'center',
    },
    favoriteIcon: {
      color: '#fff',
      fontSize: 14,
    },
    content: {
      padding: 12,
    },
    name: {
      fontSize: 14,
      fontWeight: '600',
      color: colors.text,
      marginBottom: 4,
    },
    statusRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 4,
    },
    statusDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      marginRight: 6,
    },
    status: {
      fontSize: 12,
      color: colors.textSecondary,
    },
    location: {
      fontSize: 11,
      color: colors.textSecondary,
    },
  });
