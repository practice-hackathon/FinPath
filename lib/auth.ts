import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "finpath_dev_secret_change_in_production";

export interface TokenPayload {
  email: string;
  iat?: number;
  exp?: number;
}

// FIX #3: Added expiresIn — original code had no expiry (tokens lived forever)
export function signToken(email: string): string {
  return jwt.sign({ email }, SECRET, { expiresIn: "7d" });
}

export function verifyToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, SECRET) as TokenPayload;
  } catch {
    return null;
  }
}
