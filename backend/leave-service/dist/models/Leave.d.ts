export interface Leave {
    id: string;
    user_id: string;
    start_date: Date;
    end_date: Date;
    reason: string;
    status: "pending" | "approved" | "rejected";
    approved_by: string | null;
    days: number;
    created_at: Date;
}
export declare function getAllLeaveTypes(): Promise<any>;
export declare function createLeave(userId: string, startDate: string, endDate: string, leaveTypeId: string, reason: string): Promise<any>;
export declare function getLeaves(): Promise<any>;
export declare function getLeavesByUserId(userId: string): Promise<any>;
export declare function getLeaveById(leaveId: string): Promise<any>;
export declare function updateLeaveStatus(leaveId: string, status: string, approvedBy: string): Promise<any>;
export declare function deleteLeave(leaveId: string): Promise<void>;
//# sourceMappingURL=Leave.d.ts.map