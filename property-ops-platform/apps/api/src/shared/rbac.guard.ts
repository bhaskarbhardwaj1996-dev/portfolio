import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { RbacService } from '../rbac/rbac.service';
import { RBAC_KEY } from './rbac.decorator';

@Injectable()
export class RbacGuard implements CanActivate {
  constructor(private reflector: Reflector, private readonly rbacService: RbacService) {}

  canActivate(context: ExecutionContext): boolean {
    const metadata = this.reflector.getAllAndOverride<{ resource: string; action: string }>(RBAC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!metadata) {
      return true;
    }

    const req = context.switchToHttp().getRequest();
    if (!req.user) {
      return false;
    }

    const role = req.user.role;
    return this.rbacService.can(role, metadata.resource as any, metadata.action as any);
  }
}
