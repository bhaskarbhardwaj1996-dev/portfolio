import { ConfigService } from '@nestjs/config';
import { UsersService } from '../users/users.service';
export declare class AuthService {
    private readonly usersService;
    private readonly configService;
    constructor(usersService: UsersService, configService: ConfigService);
    validateUser(email: string, password: string): Promise<{
        id: string;
        email: string;
        role: string;
        companyId: string;
    } | null>;
    login(email: string, password: string): Promise<{
        accessToken: string;
        user: {
            id: string;
            email: string;
            role: string;
            companyId: string;
        };
    } | null>;
}
//# sourceMappingURL=auth.service.d.ts.map