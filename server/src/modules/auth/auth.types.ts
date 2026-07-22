import { Document, Types } from 'mongoose';

// ─────────────────────────────────────────────────────────
// User Role Enum
// ─────────────────────────────────────────────────────────
export type UserRole = 'user' | 'admin';

// ─────────────────────────────────────────────────────────
// Core User Document Interface (extends Mongoose Document)
// Describes the shape of data stored in MongoDB + methods
// ─────────────────────────────────────────────────────────
export interface IUser extends Document {
  _id: Types.ObjectId;
  name: string;
  email: string;
  password: string;
  avatar?: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
  // Instance method to validate plaintext vs hashed password
  comparePassword(candidatePassword: string): Promise<boolean>;
}

// ─────────────────────────────────────────────────────────
// Safe Public User DTO (password omitted - safe to send)
// ─────────────────────────────────────────────────────────
export interface IUserPublic {
  _id: string;
  name: string;
  email: string;
  avatar?: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

// ─────────────────────────────────────────────────────────
// JWT Token Payload (embedded inside signed token)
// ─────────────────────────────────────────────────────────
export interface ITokenPayload {
  userId: string;
  email: string;
  role: UserRole;
}

// ─────────────────────────────────────────────────────────
// Auth Service Return Types
// ─────────────────────────────────────────────────────────
export interface IAuthResult {
  user: IUserPublic;
  token: string;
}

// ─────────────────────────────────────────────────────────
// Register DTO (validated request body shape)
// ─────────────────────────────────────────────────────────
export interface IRegisterDTO {
  name: string;
  email: string;
  password: string;
}

// ─────────────────────────────────────────────────────────
// Login DTO (validated request body shape)
// ─────────────────────────────────────────────────────────
export interface ILoginDTO {
  email: string;
  password: string;
}
