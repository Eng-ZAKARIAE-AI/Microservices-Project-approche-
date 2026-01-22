import express from "express";
import * as UserController from "../controllers/UserController";
import { authMiddleware } from "../middleware/auth";

const router = express.Router();

// Public routes
router.post("/api/auth/register", UserController.register);
router.post("/api/auth/login", UserController.login);

// Protected routes
router.get("/api/users", authMiddleware, UserController.getUsers);
router.get("/api/users/:id", authMiddleware, UserController.getUserById);
router.put("/api/users/:id", authMiddleware, UserController.updateUser);
router.delete("/api/users/:id", authMiddleware, UserController.deleteUser);

export default router;
