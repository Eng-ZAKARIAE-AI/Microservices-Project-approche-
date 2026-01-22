declare class LeaveService {
    /**
     * Create a new leave request
     */
    createLeaveRequest(userId: string, startDate: string, endDate: string, leaveTypeId: string, reason: string, userEmail?: string, userName?: string): Promise<any>;
    /**
     * Approve a leave request
     */
    approveLeave(leaveId: string, approvedBy: string, approverName?: string): Promise<any>;
    /**
     * Reject a leave request
     */
    rejectLeave(leaveId: string, rejectionReason: string, rejectedBy: string): Promise<any>;
    /**
     * Send leave request notification to admin
     */
    private sendLeaveRequestNotification;
    /**
     * Send leave approval notification to employee
     */
    private sendLeaveApprovalNotification;
    /**
     * Send leave rejection notification to employee
     */
    private sendLeaveRejectionNotification;
    /**
     * Get leave statistics
     */
    getLeaveStats(userId: string): Promise<any>;
}
declare const _default: LeaveService;
export default _default;
//# sourceMappingURL=LeaveService.d.ts.map