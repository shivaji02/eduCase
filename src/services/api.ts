import {API_BASE_URL, CHARACTERS_ENDPOINT} from '../constants';
import {ApiResponse, Character} from '../types';

class ApiService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = API_BASE_URL;
  }

  /**
   * Fetch characters with pagination
   */
  async getCharacters(page: number = 1): Promise<ApiResponse> {
    const url = `${this.baseUrl}${CHARACTERS_ENDPOINT}?page=${page}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: ApiResponse = await response.json();
    return data;
  }

  /**
   * Search characters by name with pagination
   */
  async searchCharacters(name: string, page: number = 1): Promise<ApiResponse> {
    const url = `${this.baseUrl}${CHARACTERS_ENDPOINT}?name=${encodeURIComponent(name)}&page=${page}`;

    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 404) {
        // No results found - return empty response
        return {
          info: {
            count: 0,
            pages: 0,
            next: null,
            prev: null,
          },
          results: [],
        };
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: ApiResponse = await response.json();
    return data;
  }

  /**
   * Get a single character by ID
   */
  async getCharacter(id: number): Promise<Character> {
    const url = `${this.baseUrl}${CHARACTERS_ENDPOINT}/${id}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: Character = await response.json();
    return data;
  }

  /**
   * Get multiple characters by IDs
   */
  async getCharactersByIds(ids: number[]): Promise<Character[]> {
    if (ids.length === 0) return [];

    const url = `${this.baseUrl}${CHARACTERS_ENDPOINT}/${ids.join(',')}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    // API returns single object for single ID, array for multiple
    return Array.isArray(data) ? data : [data];
  }
}

export const apiService = new ApiService();

