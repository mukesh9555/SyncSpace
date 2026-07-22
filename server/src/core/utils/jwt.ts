import jwt, { SignOptions, JwtPayload } from 'jsonwebtoken';
import { env } from '../config/env';
import { ITokenPayload } from '../../modules/auth/auth.types';

// ─────────────────────────────────────────────────────────
// JWT Service
// Centralizes token generation and verification.
// Keeping signing algorithm and secret here means changing
// from HS256 to RS256 requires modification in ONE place.
// ─────────────────────────────────────────────────────────
export class JwtService {
  private readonly secret: string;
  private readonly expiresIn: string;

  constructor() {
    this.secret = env.JWT_SECRET;
    this.expiresIn = env.JWT_EXPIRES_IN;
  }

  // ─────────────────────────────────────────────────────
  // Sign: Generate a signed Access Token from a payload
  // ─────────────────────────────────────────────────────
  public sign(payload: ITokenPayload): string {
    const options: SignOptions = {
      expiresIn: this.expiresIn as SignOptions['expiresIn'],
      algorithm: 'HS256',
    };
    return jwt.sign(payload, this.secret, options);
  }

  // ─────────────────────────────────────────────────────
  // Verify: Decode and validate a token string
  // Throws JsonWebTokenError on invalid signature
  // Throws TokenExpiredError on expiry
  // ─────────────────────────────────────────────────────
  public verify(token: string): ITokenPayload {
    const decoded = jwt.verify(token, this.secret) as JwtPayload & ITokenPayload;
    return {
      userId: decoded.userId,
      email: decoded.email,
      role: decoded.role,
    };
  }
}

// Export singleton instance — one JWT service across the entire process
export const jwtService = new JwtService();
