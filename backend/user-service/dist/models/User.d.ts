export declare function createUser(email: string, password: string, firstName: string, lastName: string, role?: string): Promise<any>;
export declare function getUserByEmail(email: string): Promise<any>;
export declare function getUserById(id: string): Promise<any>;
export declare function getAllUsers(): Promise<any[]>;
export declare function updateUser(id: string, firstName: string, lastName: string): Promise<any>;
export declare function deleteUser(id: string): Promise<void>;
//# sourceMappingURL=User.d.ts.map