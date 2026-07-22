import mongoose, { Schema } from 'mongoose';
import bcrypt from 'bcryptjs';
import { IUser } from './auth.types';

const SALT_ROUNDS = 12;

// ─────────────────────────────────────────────────────────
// User Schema Definition
// ─────────────────────────────────────────────────────────
const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [50, 'Name cannot exceed 50 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [8, 'Password must be at least 8 characters'],
      select: false, // Never returned in queries by default
    },
    avatar: {
      type: String,
      default: undefined,
    },
    role: {
      type: String,
      enum: {
        values: ['user', 'admin'],
        message: 'Role must be either user or admin',
      },
      default: 'user',
    },
  },
  {
    timestamps: true,         // Adds createdAt / updatedAt automatically
    versionKey: false,        // Removes __v field
  }
);

// ─────────────────────────────────────────────────────────
// Index: Optimize lookups by email during authentication
// ─────────────────────────────────────────────────────────
UserSchema.index({ email: 1 });

// ─────────────────────────────────────────────────────────
// Pre-Save Hook: Hash password only when it is new or changed
// Prevents double-hashing on unrelated document updates
// ─────────────────────────────────────────────────────────
UserSchema.pre<IUser>('save', async function (next) {
  if (!this.isModified('password')) return next();

  try {
    const salt = await bcrypt.genSalt(SALT_ROUNDS);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error: unknown) {
    next(error instanceof Error ? error : new Error('Password hashing failed'));
  }
});

// ─────────────────────────────────────────────────────────
// Instance Method: Compare plaintext candidate vs stored hash
// Returns true on match, false on mismatch
// ─────────────────────────────────────────────────────────
UserSchema.methods.comparePassword = async function (
  candidatePassword: string
): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

// ─────────────────────────────────────────────────────────
// toJSON Transform: Strip password from all JSON serialization
// Prevents accidental password exposure in API responses
// ─────────────────────────────────────────────────────────
UserSchema.set('toJSON', {
  virtuals: false,
  transform(_doc, ret) {
    const obj = ret as unknown as Record<string, unknown>;
    obj['_id'] = String(obj['_id']);
    delete obj['password'];
    return obj;
  },
});

export const User = mongoose.model<IUser>('User', UserSchema);
