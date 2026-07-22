import { User } from './user.model';
import { jwtService } from '../../core/utils/jwt';
import { ConflictError, UnauthorizedError, NotFoundError } from '../../core/errors/ApiError';
import { logger } from '../../core/utils/logger';
import { IAuthResult, IUserPublic } from './auth.types';
import { RegisterInput, LoginInput } from './auth.validation';

// ─────────────────────────────────────────────────────────
// AuthService
//
// Owns all authentication business logic.
// Completely decoupled from HTTP — no Request or Response.
// This allows reuse in CLI tools, test suites, or future
// GraphQL resolvers without modification.
// ─────────────────────────────────────────────────────────
export class AuthService {

  // ──────────────────────────────────────────────────────
  // register: Create a new user account
  // ──────────────────────────────────────────────────────
  public async register(input: RegisterInput): Promise<IAuthResult> {
    const { name, email, password } = input;

    // Check for existing account with the same email
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new ConflictError(`An account with email '${email}' already exists.`);
    }

    // Create user — bcrypt pre-save hook runs automatically
    const user = await User.create({ name, email, password });

    logger.info(`New user registered: ${email} [${user._id}]`);

    // Build JWT payload from the new user
    const token = jwtService.sign({
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    });

    // toJSON() strips password automatically
    const publicUser = user.toJSON() as unknown as IUserPublic;

    return { user: publicUser, token };
  }

  // ──────────────────────────────────────────────────────
  // login: Authenticate an existing user
  // ──────────────────────────────────────────────────────
  public async login(input: LoginInput): Promise<IAuthResult> {
    const { email, password } = input;

    // select('+password') is required because 'select: false' hides
    // the password field in all queries by default
    const user = await User.findOne({ email }).select('+password');

    // Intentional: same generic error for wrong email AND wrong password
    // Prevents user enumeration attacks (attacker can't determine if
    // an email exists or not from the error message)
    if (!user) {
      throw new UnauthorizedError('Invalid email or password.');
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      throw new UnauthorizedError('Invalid email or password.');
    }

    logger.info(`User logged in: ${email} [${user._id}]`);

    const token = jwtService.sign({
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    });

    const publicUser = user.toJSON() as unknown as IUserPublic;

    return { user: publicUser, token };
  }

  // ──────────────────────────────────────────────────────
  // getMe: Fetch the current authenticated user's profile
  // ──────────────────────────────────────────────────────
  public async getMe(userId: string): Promise<IUserPublic> {
    const user = await User.findById(userId);

    if (!user) {
      // Token was valid but user was deleted — edge case
      throw new NotFoundError('User account not found.');
    }

    return user.toJSON() as unknown as IUserPublic;
  }
}

// Export singleton instance
export const authService = new AuthService();
