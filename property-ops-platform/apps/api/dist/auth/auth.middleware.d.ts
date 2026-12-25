import { NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';
type AuthenticatedRequest = Request & {
    user?: {
        id: string;
        role: string;
        companyId: string;
    } | null;
};
export declare class AuthMiddleware implements NestMiddleware {
    use(req: AuthenticatedRequest, _res: Response, next: NextFunction): void;
}
export {};
//# sourceMappingURL=auth.middleware.d.ts.map