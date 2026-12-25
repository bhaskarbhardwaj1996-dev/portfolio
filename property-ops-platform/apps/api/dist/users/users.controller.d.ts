import { AuditService } from '../audit/audit.service';
import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    private readonly auditService;
    constructor(usersService: UsersService, auditService: AuditService);
    getMe(req: any): Promise<import("./users.service").AppUser | {
        message: string;
    }>;
}
//# sourceMappingURL=users.controller.d.ts.map