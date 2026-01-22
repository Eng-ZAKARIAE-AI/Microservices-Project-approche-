import * as LeaveModel from "../models/Leave";

export async function getLeaveTypes(req: any, res: any) {
  try {
    const leaveTypes = await LeaveModel.getAllLeaveTypes();
    
    const formatted = leaveTypes.map((type: any) => ({
      id: type.id,
      name: type.name,
      description: type.description,
    }));

    res.json(formatted);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function createLeave(req: any, res: any) {
  try {
    const { startDate, endDate, reason, leaveTypeId } = req.body;
    const userId = req.user.id;

    if (!startDate || !endDate || !leaveTypeId) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const leave = await LeaveModel.createLeave(
      userId,
      startDate,
      endDate,
      leaveTypeId,
      reason || ""
    );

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
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getLeaves(req: any, res: any) {
  try {
    const leaves = await LeaveModel.getLeaves();

    const formattedLeaves = leaves.map((leave: any) => ({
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
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getLeavesByUser(req: any, res: any) {
  try {
    const { userId } = req.params;

    const leaves = await LeaveModel.getLeavesByUserId(userId);

    const formattedLeaves = leaves.map((leave: any) => ({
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
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function updateLeave(req: any, res: any) {
  try {
    const { id } = req.params;
    const { startDate, endDate, reason } = req.body;

    // Update leave implementation
    res.json({ message: "Not implemented" });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function approveLeave(req: any, res: any) {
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
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function rejectLeave(req: any, res: any) {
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
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function deleteLeave(req: any, res: any) {
  try {
    const { id } = req.params;

    await LeaveModel.deleteLeave(id);

    res.json({ message: "Leave deleted successfully" });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}
