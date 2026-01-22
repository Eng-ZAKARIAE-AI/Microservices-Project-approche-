"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateToken = generateToken;
exports.verifyToken = verifyToken;
exports.authMiddleware = authMiddleware;
exports.optionalAuthMiddleware = optionalAuthMiddleware;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
function generateToken(id, email, role = "user") {
    const secret = process.env.JWT_SECRET || "secret-key";
    const expiresIn = process.env.JWT_EXPIRY || "7d";
    return jsonwebtoken_1.default.sign({ id, email, role }, secret, { expiresIn: expiresIn });
}
function verifyToken(token) {
    const secret = process.env.JWT_SECRET || "secret-key";
    try {
        return jsonwebtoken_1.default.verify(token, secret);
    }
    catch (error) {
        throw new Error("Invalid or expired token");
    }
}
function authMiddleware(req, res, next) {
    try {
        const token = req.headers.authorization?.replace("Bearer ", "") ||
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
    }
    catch (error) {
        res
            .status(401)
            .json({ error: "Unauthorized", details: error.message });
    }
}
function optionalAuthMiddleware(req, res, next) {
    try {
        const token = req.headers.authorization?.replace("Bearer ", "") ||
            req.cookies?.token;
        if (token) {
            const decoded = verifyToken(token);
            req.userId = decoded.id;
            req.userRole = decoded.role;
            req.token = token;
        }
        next();
    }
    catch (error) {
        // Continue without auth
        next();
    }
}
//# sourceMappingURL=auth.js.map