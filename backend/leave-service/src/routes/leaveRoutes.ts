import express from "express";
import * as LeaveController from "../controllers/LeaveController";
import { authMiddleware } from "../middleware/auth";

const router = express.Router();

// Public/Protected routes
router.get("/api/leave-types", authMiddleware, LeaveController.getLeaveTypes);

// Protected routes
router.get("/api/leaves", authMiddleware, LeaveController.getLeaves);
router.get("/api/leaves/user/:userId", authMiddleware, LeaveController.getLeavesByUser);
router.post("/api/leaves", authMiddleware, LeaveController.createLeave);
router.put("/api/leaves/:id", authMiddleware, LeaveController.updateLeave);
router.put("/api/leaves/:id/approve", authMiddleware, LeaveController.approveLeave);
router.put("/api/leaves/:id/reject", authMiddleware, LeaveController.rejectLeave);
router.delete("/api/leaves/:id", authMiddleware, LeaveController.deleteLeave);

export default router;
