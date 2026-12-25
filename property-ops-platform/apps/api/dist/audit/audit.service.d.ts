import { AuditRepository } from './audit.repository';
export interface AuditEntry {
    id: string;
    companyId: string;
    actorId?: string;
    targetType: string;
    targetId: string;
    action: string;
    previousState?: string;
    newState?: string;
    reason?: string;
    metadata?: Record<string, unknown>;
    createdAt: Date;
}
export declare class AuditService {
    private readonly repository;
    constructor(repository: AuditRepository);
    log(entry: Omit<AuditEntry, 'id' | 'createdAt'>): Promise<any>;
    list(companyId: string): Promise<any[]>;
    recordSensitiveAction(params: {
        companyId: string;
        actorId?: string;
        targetType: string;
        targetId: string;
        action: string;
        reason?: string;
        metadata?: Record<string, unknown>;
        previousState?: string;
        newState?: string;
    }): Promise<any>;
}
//# sourceMappingURL=audit.service.d.ts.map