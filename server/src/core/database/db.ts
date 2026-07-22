import mongoose from 'mongoose';
import { env } from '../config/env';
import { logger } from '../utils/logger';

export interface IDatabaseHealth {
  isConnected: boolean;
  readyState: string;
  host?: string;
  name?: string;
}

const readyStateNames: Record<number, string> = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
};

export class DatabaseManager {
  private static instance: DatabaseManager;
  private isConnected = false;

  private constructor() {
    this.setupListeners();
  }

  public static getInstance(): DatabaseManager {
    if (!DatabaseManager.instance) {
      DatabaseManager.instance = new DatabaseManager();
    }
    return DatabaseManager.instance;
  }

  private setupListeners(): void {
    mongoose.connection.on('connected', () => {
      this.isConnected = true;
      logger.info('🌱 Mongoose connected to MongoDB cluster');
    });

    mongoose.connection.on('error', (err) => {
      this.isConnected = false;
      logger.error(`❌ Mongoose connection error: ${err.message}`);
    });

    mongoose.connection.on('disconnected', () => {
      this.isConnected = false;
      logger.warn('⚠️ Mongoose connection disconnected');
    });
  }

  public async connect(): Promise<void> {
    if (this.isConnected) {
      logger.info('Database already connected.');
      return;
    }

    try {
      mongoose.set('strictQuery', true);
      await mongoose.connect(env.MONGO_URI, {
        serverSelectionTimeoutMS: 5000,
        maxPoolSize: 10,
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Unknown database connection error';
      logger.error(`❌ Initial MongoDB connection failed: ${message}`);
      // Do not hard crash immediately in non-production, allow graceful degradation
    }
  }

  public async disconnect(): Promise<void> {
    if (this.isConnected) {
      await mongoose.connection.close();
      this.isConnected = false;
      logger.info('🔌 Mongoose connection closed gracefully.');
    }
  }

  public getHealthStatus(): IDatabaseHealth {
    const state = mongoose.connection.readyState;
    return {
      isConnected: state === 1,
      readyState: readyStateNames[state] || 'unknown',
      host: mongoose.connection.host || undefined,
      name: mongoose.connection.name || undefined,
    };
  }
}

export const dbManager = DatabaseManager.getInstance();
