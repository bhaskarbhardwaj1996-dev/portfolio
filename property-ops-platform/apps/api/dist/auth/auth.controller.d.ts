import { AuthService } from './auth.service';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(body: {
        email: string;
        password: string;
    }): Promise<{
        accessToken: string;
        user: {
            id: string;
            email: string;
            role: string;
            companyId: string;
        };
    } | {
        message: string;
    }>;
}
//# sourceMappingURL=auth.controller.d.ts.map