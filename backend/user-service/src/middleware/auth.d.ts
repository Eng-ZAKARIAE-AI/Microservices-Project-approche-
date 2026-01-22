import jwt from "jsonwebtoken";
export declare function generateToken(userId: string, email: string, role: string): string;
export declare function verifyToken(token: string): string | jwt.JwtPayload | null;
export declare function authMiddleware(req: any, res: any, next: any): any;
//# sourceMappingURL=auth.d.ts.map