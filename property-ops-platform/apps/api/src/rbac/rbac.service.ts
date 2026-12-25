import { Injectable } from '@nestjs/common';

export type Resource = 'companies' | 'properties' | 'tickets' | 'incidents' | 'work_orders' | 'vendors' | 'audit_events' | 'attachments';
export type Action = 'create' | 'view' | 'update' | 'delete' | 'assign' | 'close' | 'approve' | 'upload';

@Injectable()
export class RbacService {
  can(role: string, resource: Resource, action: Action, context?: { companyId?: string; propertyId?: string }) {
    const permissions: Record<string, Action[]> = {
      super_admin: ['create', 'view', 'update', 'delete', 'assign', 'close', 'approve', 'upload'],
      company_admin: ['create', 'view', 'update', 'assign', 'approve', 'upload'],
      central_operations_head: ['view', 'assign', 'close', 'update', 'upload'],
      property_manager: ['create', 'view', 'update', 'assign', 'close', 'upload'],
      site_supervisor: ['create', 'view', 'update', 'close', 'upload'],
      helpdesk_executive: ['create', 'view', 'assign', 'upload'],
      maintenance_lead: ['create', 'view', 'update', 'assign', 'approve', 'upload'],
      technician: ['view', 'update', 'upload'],
      vendor: ['view', 'upload'],
      resident: ['create', 'view', 'upload'],
      auditor: ['view'],
    };

    const allowedActions = permissions[role] ?? [];
    return allowedActions.includes(action);
  }
}
