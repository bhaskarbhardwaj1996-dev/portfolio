import { SetMetadata } from '@nestjs/common';

export const RBAC_KEY = 'rbac';
export const RequireRbac = (resource: string, action: string) => SetMetadata(RBAC_KEY, { resource, action });
