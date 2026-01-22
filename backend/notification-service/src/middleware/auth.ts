import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export interface AuthRequest extends Request {
  userId?: string;
  userRole?: string;
  token?: string;
}

export function generateToken(
  id: string,
  email: string,
  role: string = "user"
): string {
  const secret = process.env.JWT_SECRET || "secret-key";
  const expiresIn = process.env.JWT_EXPIRY || "7d";

  return jwt.sign({ id, email, role }, secret as any, { expiresIn: expiresIn as any });
}

export function verifyToken(token: string): any {
  const secret = process.env.JWT_SECRET || "secret-key";

  try {
    return jwt.verify(token, secret);
  } catch (error) {
    throw new Error("Invalid or expired token");
  }
}

export function authMiddleware(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void {
  try {
    const token =
      req.headers.authorization?.replace("Bearer ", "") ||
      req.cookies?.token;

    if (!token) {
      res.status(401).json({ error: "No token provided" });
      return;
    }

    const decoded = verifyToken(token);
    req.userId = decoded.id;
    req.userRole = decoded.role;
    req.token = token;

    next();
  } catch (error) {
    res
      .status(401)
      .json({ error: "Unauthorized", details: (error as Error).message });
  }
}

export function optionalAuthMiddleware(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void {
  try {
    const token =
      req.headers.authorization?.replace("Bearer ", "") ||
      req.cookies?.token;

    if (token) {
      const decoded = verifyToken(token);
      req.userId = decoded.id;
      req.userRole = decoded.role;
      req.token = token;
    }

    next();
  } catch (error) {
    // Continue without auth
    next();
  }
}
