import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';

@Injectable()
export class TenantGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();
    const companyId = req.user?.companyId ?? req.headers['x-company-id'] ?? process.env.DEFAULT_COMPANY_ID ?? 'company-horizon';
    req.tenant = { companyId };
    return true;
  }
}
