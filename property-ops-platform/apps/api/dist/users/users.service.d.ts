export interface AppUser {
    id: string;
    email: string;
    role: string;
    companyId: string;
}
export declare class UsersService {
    findByEmail(email: string): Promise<AppUser | undefined>;
    findById(id: string, companyId?: string): Promise<AppUser | undefined>;
    listForCompany(companyId: string): Promise<AppUser[]>;
}
//# sourceMappingURL=users.service.d.ts.map