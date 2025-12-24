const LOG_LEVELS = {
  DEBUG: 0,
  INFO: 1,
  WARN: 2,
  ERROR: 3,
} as const;

type LogLevel = keyof typeof LOG_LEVELS;

class Logger {
  private logLevel: LogLevel;

  constructor() {
    this.logLevel = __DEV__ ? 'DEBUG' : 'ERROR';
  }

  private shouldLog(level: LogLevel): boolean {
    return LOG_LEVELS[level] >= LOG_LEVELS[this.logLevel];
  }

  private formatMessage(level: LogLevel, message: string, data?: any): void {
    const timestamp = new Date().toISOString();
    const prefix = `[${timestamp}] [${level}]`;
    if (data) {
      console.log(`${prefix} ${message}`, data);
    } else {
      console.log(`${prefix} ${message}`);
    }
  }

  debug(message: string, data?: any): void {
    if (this.shouldLog('DEBUG')) {
      this.formatMessage('DEBUG', message, data);
    }
  }

  info(message: string, data?: any): void {
    if (this.shouldLog('INFO')) {
      const timestamp = new Date().toISOString();
      const prefix = `[${timestamp}] [INFO]`;
      if (data) {
        console.info(`${prefix} ${message}`, data);
      } else {
        console.info(`${prefix} ${message}`);
      }
    }
  }

  warn(message: string, data?: any): void {
    if (this.shouldLog('WARN')) {
      const timestamp = new Date().toISOString();
      const prefix = `[${timestamp}] [WARN]`;
      if (data) {
        console.warn(`${prefix} ${message}`, data);
      } else {
        console.warn(`${prefix} ${message}`);
      }
    }
  }

  error(message: string, error?: Error | any): void {
    if (this.shouldLog('ERROR')) {
      const timestamp = new Date().toISOString();
      const prefix = `[${timestamp}] [ERROR]`;
      const errorData = error instanceof Error 
        ? {message: error.message, stack: error.stack}
        : error;
      if (errorData) {
        console.error(`${prefix} ${message}`, errorData);
      } else {
        console.error(`${prefix} ${message}`);
      }
    }
  }
}

export const logger = new Logger();

