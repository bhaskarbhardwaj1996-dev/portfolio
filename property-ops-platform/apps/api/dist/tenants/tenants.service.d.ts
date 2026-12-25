import { ConfigService } from '@nestjs/config';
export interface TenantContext {
    companyId: string;
    userId: string;
    role: string;
}
export declare class TenantsService {
    private readonly configService;
    constructor(configService: ConfigService);
    resolveTenant(requestHeaders: Record<string, string | undefined>, fallbackUserId?: string): TenantContext;
}
//# sourceMappingURL=tenants.service.d.ts.map