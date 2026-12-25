export declare class AuditRepository {
    write(entry: {
        companyId: string;
        actorId?: string;
        targetType: string;
        targetId: string;
        action: string;
        previousState?: string;
        newState?: string;
        reason?: string;
        metadata?: Record<string, unknown>;
    }): Promise<any>;
}
//# sourceMappingURL=audit.repository.d.ts.map