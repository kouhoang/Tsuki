import AsyncStorage from '@react-native-async-storage/async-storage';
import {logger} from '../../utils/logger';

class StorageService {
  async getItem<T>(key: string): Promise<T | null> {
    try {
      const value = await AsyncStorage.getItem(key);
      if (value === null) {
        return null;
      }
      return JSON.parse(value) as T;
    } catch (error) {
      logger.error(`Error getting item ${key}:`, error);
      return null;
    }
  }

  async setItem<T>(key: string, value: T): Promise<boolean> {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      logger.error(`Error setting item ${key}:`, error);
      return false;
    }
  }

  async removeItem(key: string): Promise<boolean> {
    try {
      await AsyncStorage.removeItem(key);
      return true;
    } catch (error) {
      logger.error(`Error removing item ${key}:`, error);
      return false;
    }
  }

  async clear(): Promise<boolean> {
    try {
      await AsyncStorage.clear();
      return true;
    } catch (error) {
      logger.error('Error clearing storage:', error);
      return false;
    }
  }

  async getAllKeys(): Promise<string[]> {
    try {
      return await AsyncStorage.getAllKeys();
    } catch (error) {
      logger.error('Error getting all keys:', error);
      return [];
    }
  }

  async multiGet<T>(keys: string[]): Promise<[string, T | null][]> {
    try {
      const items = await AsyncStorage.multiGet(keys);
      return items.map(([key, value]) => [
        key,
        value ? (JSON.parse(value) as T) : null,
      ]);
    } catch (error) {
      logger.error('Error multi getting items:', error);
      return keys.map(key => [key, null]);
    }
  }

  async multiSet(items: [string, any][]): Promise<boolean> {
    try {
      const stringifiedItems = items.map(([key, value]) => [
        key,
        JSON.stringify(value),
      ]);
      await AsyncStorage.multiSet(stringifiedItems);
      return true;
    } catch (error) {
      logger.error('Error multi setting items:', error);
      return false;
    }
  }
}

export const storageService = new StorageService();

