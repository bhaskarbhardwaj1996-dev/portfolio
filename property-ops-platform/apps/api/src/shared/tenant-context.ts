export interface TenantContext {
  companyId: string;
  userId: string;
  role: string;
}

export function createTenantContext(companyId: string, userId: string, role: string): TenantContext {
  return { companyId, userId, role };
}
