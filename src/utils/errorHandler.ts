import {ApiError} from '../types';
import {ERROR_MESSAGES} from '../constants';
import {logger} from './logger';
import axios, {AxiosError} from 'axios';

export const handleApiError = (error: unknown): ApiError => {
  logger.error('API Error:', error);

  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<{message?: string; errors?: Record<string, string[]>}>;
    
    if (axiosError.response) {
      const {status, data} = axiosError.response;
      
      switch (status) {
        case 400:
          return {
            message: data?.message || ERROR_MESSAGES.VALIDATION_ERROR,
            statusCode: status,
            errors: data?.errors,
          };
        case 401:
          return {
            message: data?.message || ERROR_MESSAGES.UNAUTHORIZED,
            statusCode: status,
          };
        case 403:
          return {
            message: data?.message || ERROR_MESSAGES.FORBIDDEN,
            statusCode: status,
          };
        case 404:
          return {
            message: data?.message || ERROR_MESSAGES.NOT_FOUND,
            statusCode: status,
          };
        case 500:
        default:
          return {
            message: data?.message || ERROR_MESSAGES.SERVER_ERROR,
            statusCode: status,
          };
      }
    }

    if (axiosError.request) {
      return {
        message: ERROR_MESSAGES.NETWORK_ERROR,
      };
    }
  }

  if (error instanceof Error) {
    return {
      message: error.message || ERROR_MESSAGES.UNKNOWN_ERROR,
    };
  }

  return {
    message: ERROR_MESSAGES.UNKNOWN_ERROR,
  };
};

export const getErrorMessage = (error: ApiError | string): string => {
  if (typeof error === 'string') {
    return error;
  }
  return error.message || ERROR_MESSAGES.UNKNOWN_ERROR;
};

