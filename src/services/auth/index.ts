import {apiService} from '../api';
import {storageService} from '../storage';
import {STORAGE_KEYS} from '../../constants';
import {LoginCredentials, RegisterData, User, ApiResponse} from '../../types';
import {logger} from '../../utils/logger';

interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

class AuthService {
  async login(credentials: LoginCredentials): Promise<{user: User; tokens: AuthTokens}> {
    try {
      const response = await apiService.post<{user: User; tokens: AuthTokens}>(
        '/auth/login',
        credentials,
      );

      if (response.success && response.data) {
        const {user, tokens} = response.data;
        
        // Store tokens and user data
        await storageService.setItem(STORAGE_KEYS.AUTH_TOKEN, tokens.accessToken);
        await storageService.setItem(STORAGE_KEYS.REFRESH_TOKEN, tokens.refreshToken);
        await storageService.setItem(STORAGE_KEYS.USER_DATA, user);

        logger.info('Login successful');
        return {user, tokens};
      }

      throw new Error('Login failed');
    } catch (error) {
      logger.error('Login error:', error);
      throw error;
    }
  }

  async register(data: RegisterData): Promise<{user: User; tokens: AuthTokens}> {
    try {
      const response = await apiService.post<{user: User; tokens: AuthTokens}>(
        '/auth/register',
        data,
      );

      if (response.success && response.data) {
        const {user, tokens} = response.data;
        
        // Store tokens and user data
        await storageService.setItem(STORAGE_KEYS.AUTH_TOKEN, tokens.accessToken);
        await storageService.setItem(STORAGE_KEYS.REFRESH_TOKEN, tokens.refreshToken);
        await storageService.setItem(STORAGE_KEYS.USER_DATA, user);

        logger.info('Registration successful');
        return {user, tokens};
      }

      throw new Error('Registration failed');
    } catch (error) {
      logger.error('Registration error:', error);
      throw error;
    }
  }

  async logout(): Promise<void> {
    try {
      // Call logout API if needed
      // await apiService.post('/auth/logout');
      
      // Clear storage
      await storageService.removeItem(STORAGE_KEYS.AUTH_TOKEN);
      await storageService.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
      await storageService.removeItem(STORAGE_KEYS.USER_DATA);

      logger.info('Logout successful');
    } catch (error) {
      logger.error('Logout error:', error);
      // Still clear local storage even if API call fails
      await storageService.removeItem(STORAGE_KEYS.AUTH_TOKEN);
      await storageService.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
      await storageService.removeItem(STORAGE_KEYS.USER_DATA);
    }
  }

  async getCurrentUser(): Promise<User | null> {
    try {
      const user = await storageService.getItem<User>(STORAGE_KEYS.USER_DATA);
      return user;
    } catch (error) {
      logger.error('Get current user error:', error);
      return null;
    }
  }

  async getToken(): Promise<string | null> {
    try {
      const token = await storageService.getItem<string>(STORAGE_KEYS.AUTH_TOKEN);
      return token;
    } catch (error) {
      logger.error('Get token error:', error);
      return null;
    }
  }

  async isAuthenticated(): Promise<boolean> {
    const token = await this.getToken();
    return !!token;
  }

  async refreshToken(): Promise<string | null> {
    try {
      const refreshToken = await storageService.getItem<string>(
        STORAGE_KEYS.REFRESH_TOKEN,
      );

      if (!refreshToken) {
        throw new Error('No refresh token available');
      }

      const response = await apiService.post<{accessToken: string}>(
        '/auth/refresh',
        {refreshToken},
      );

      if (response.success && response.data) {
        const {accessToken} = response.data;
        await storageService.setItem(STORAGE_KEYS.AUTH_TOKEN, accessToken);
        return accessToken;
      }

      throw new Error('Token refresh failed');
    } catch (error) {
      logger.error('Refresh token error:', error);
      await this.logout();
      return null;
    }
  }
}

export const authService = new AuthService();

