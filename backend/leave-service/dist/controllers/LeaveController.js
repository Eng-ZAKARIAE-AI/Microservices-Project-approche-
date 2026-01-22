"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.getLeaveTypes = getLeaveTypes;
exports.createLeave = createLeave;
exports.getLeaves = getLeaves;
exports.getLeavesByUser = getLeavesByUser;
exports.updateLeave = updateLeave;
exports.approveLeave = approveLeave;
exports.rejectLeave = rejectLeave;
exports.deleteLeave = deleteLeave;
const LeaveModel = __importStar(require("../models/Leave"));
async function getLeaveTypes(req, res) {
    try {
        const leaveTypes = await LeaveModel.getAllLeaveTypes();
        const formatted = leaveTypes.map((type) => ({
            id: type.id,
            name: type.name,
            description: type.description,
        }));
        res.json(formatted);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
}
async function createLeave(req, res) {
    try {
        const { startDate, endDate, reason, leaveTypeId } = req.body;
        const userId = req.user.id;
        if (!startDate || !endDate || !leaveTypeId) {
            return res.status(400).json({ error: "Missing required fields" });
        }
        const leave = await LeaveModel.createLeave(userId, startDate, endDate, leaveTypeId, reason || "");
        res.status(201).json({
            id: leave.id,
            userId: leave.user_id,
            startDate: leave.start_date,
            endDate: leave.end_date,
            leaveTypeId: leave.leave_type_id,
            reason: leave.reason,
            status: leave.status,
            days: leave.days,
            createdAt: leave.created_at,
        });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
}
async function getLeaves(req, res) {
    try {
        const leaves = await LeaveModel.getLeaves();
        const formattedLeaves = leaves.map((leave) => ({
            id: leave.id,
            userId: leave.user_id,
            startDate: leave.start_date,
            endDate: leave.end_date,
            leaveType: {
                name: leave.leave_type_name || "Unknown",
            },
            reason: leave.reason,
            status: leave.status,
            approvedBy: leave.approved_by,
            days: leave.days,
            createdAt: leave.created_at,
        }));
        res.json(formattedLeaves);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
}
async function getLeavesByUser(req, res) {
    try {
        const { userId } = req.params;
        const leaves = await LeaveModel.getLeavesByUserId(userId);
        const formattedLeaves = leaves.map((leave) => ({
            id: leave.id,
            userId: leave.user_id,
            startDate: leave.start_date,
            endDate: leave.end_date,
            reason: leave.reason,
            status: leave.status,
            approvedBy: leave.approved_by,
            days: leave.days,
            createdAt: leave.created_at,
        }));
        res.json(formattedLeaves);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
}
async function updateLeave(req, res) {
    try {
        const { id } = req.params;
        const { startDate, endDate, reason } = req.body;
        // Update leave implementation
        res.json({ message: "Not implemented" });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
}
async function approveLeave(req, res) {
    try {
        const { id } = req.params;
        const approvedBy = req.user.id;
        const leave = await LeaveModel.updateLeaveStatus(id, "approved", approvedBy);
        res.json({
            id: leave.id,
            userId: leave.user_id,
            startDate: leave.start_date,
            endDate: leave.end_date,
            reason: leave.reason,
            status: leave.status,
            approvedBy: leave.approved_by,
            days: leave.days,
            createdAt: leave.created_at,
        });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
}
async function rejectLeave(req, res) {
    try {
        const { id } = req.params;
        const approvedBy = req.user.id;
        const leave = await LeaveModel.updateLeaveStatus(id, "rejected", approvedBy);
        res.json({
            id: leave.id,
            userId: leave.user_id,
            startDate: leave.start_date,
            endDate: leave.end_date,
            reason: leave.reason,
            status: leave.status,
            approvedBy: leave.approved_by,
            days: leave.days,
            createdAt: leave.created_at,
        });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
}
async function deleteLeave(req, res) {
    try {
        const { id } = req.params;
        await LeaveModel.deleteLeave(id);
        res.json({ message: "Leave deleted successfully" });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
}
//# sourceMappingURL=LeaveController.js.map