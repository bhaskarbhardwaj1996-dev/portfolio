import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export interface TenantContext {
  companyId: string;
  userId: string;
  role: string;
}

@Injectable()
export class TenantsService {
  constructor(private readonly configService: ConfigService) {}

  resolveTenant(requestHeaders: Record<string, string | undefined>, fallbackUserId = 'user-super-admin'): TenantContext {
    const defaultCompanyId = this.configService.get<string>('DEFAULT_COMPANY_ID', 'company-horizon');
    const companyId = requestHeaders['x-company-id'] ?? defaultCompanyId;
    return {
      companyId,
      userId: fallbackUserId,
      role: 'super_admin',
    };
  }
}
