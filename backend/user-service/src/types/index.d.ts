export interface User {
    id: string;
    email: string;
    password: string;
    first_name: string;
    last_name: string;
    role: "admin" | "employee";
    created_at: Date;
}
export interface AuthRequest {
    email: string;
    password: string;
}
export interface RegisterRequest {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    role?: "admin" | "employee";
}
//# sourceMappingURL=index.d.ts.map