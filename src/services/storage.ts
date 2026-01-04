import AsyncStorage from '@react-native-async-storage/async-storage';
import {STORAGE_KEYS} from '../constants';
import {Character} from '../types';

class StorageService {
  /**
   * Save favorites to local storage
   */
  async saveFavorites(favorites: Character[]): Promise<void> {
    try {
      const jsonValue = JSON.stringify(favorites);
      await AsyncStorage.setItem(STORAGE_KEYS.FAVORITES, jsonValue);
    } catch (error) {
      console.error('Error saving favorites:', error);
      throw error;
    }
  }

  /**
   * Load favorites from local storage
   */
  async loadFavorites(): Promise<Character[]> {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.FAVORITES);
      return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (error) {
      console.error('Error loading favorites:', error);
      return [];
    }
  }

  /**
   * Save cached characters for offline access
   */
  async cacheCharacters(characters: Character[]): Promise<void> {
    try {
      const jsonValue = JSON.stringify(characters);
      await AsyncStorage.setItem(STORAGE_KEYS.CACHED_CHARACTERS, jsonValue);
    } catch (error) {
      console.error('Error caching characters:', error);
    }
  }

  /**
   * Load cached characters
   */
  async loadCachedCharacters(): Promise<Character[]> {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.CACHED_CHARACTERS);
      return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (error) {
      console.error('Error loading cached characters:', error);
      return [];
    }
  }

  /**
   * Save theme preference
   */
  async saveTheme(mode: string): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.THEME_MODE, mode);
    } catch (error) {
      console.error('Error saving theme:', error);
    }
  }

  /**
   * Load theme preference
   */
  async loadTheme(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(STORAGE_KEYS.THEME_MODE);
    } catch (error) {
      console.error('Error loading theme:', error);
      return null;
    }
  }

  /**
   * Save last viewed character ID
   */
  async saveLastViewed(characterId: number): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.LAST_VIEWED, String(characterId));
    } catch (error) {
      console.error('Error saving last viewed:', error);
    }
  }

  /**
   * Get last viewed character ID
   */
  async getLastViewed(): Promise<number | null> {
    try {
      const value = await AsyncStorage.getItem(STORAGE_KEYS.LAST_VIEWED);
      return value != null ? parseInt(value, 10) : null;
    } catch (error) {
      console.error('Error getting last viewed:', error);
      return null;
    }
  }

  /**
   * Clear all app data
   */
  async clearAll(): Promise<void> {
    try {
      const keys = Object.values(STORAGE_KEYS);
      await AsyncStorage.multiRemove(keys);
    } catch (error) {
      console.error('Error clearing storage:', error);
      throw error;
    }
  }
}

export const storageService = new StorageService();
