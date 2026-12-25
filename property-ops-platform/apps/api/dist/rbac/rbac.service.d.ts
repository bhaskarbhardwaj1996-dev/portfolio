export type Resource = 'companies' | 'properties' | 'tickets' | 'incidents' | 'work_orders' | 'vendors' | 'audit_events' | 'attachments';
export type Action = 'create' | 'view' | 'update' | 'delete' | 'assign' | 'close' | 'approve' | 'upload';
export declare class RbacService {
    can(role: string, resource: Resource, action: Action, context?: {
        companyId?: string;
        propertyId?: string;
    }): boolean;
}
//# sourceMappingURL=rbac.service.d.ts.map