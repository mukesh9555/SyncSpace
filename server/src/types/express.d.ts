// ─────────────────────────────────────────────────────────────────────────────
// Express Type Augmentation
//
// This file extends the native Express Request interface via TypeScript
// Declaration Merging (module augmentation). It adds a type-safe `user`
// property to every Express Request object after authentication middleware
// has successfully validated the JWT token and hydrated the user.
//
// Without this file: req.user would be `any` (or not exist at all)
// With this file:    req.user is ITokenPayload — fully type-safe
// ─────────────────────────────────────────────────────────────────────────────

import { ITokenPayload } from '../modules/auth/auth.types';

declare global {
  namespace Express {
    interface Request {
      user?: ITokenPayload;
    }
  }
}
