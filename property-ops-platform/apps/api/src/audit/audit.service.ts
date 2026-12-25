import { Injectable } from '@nestjs/common';
import { dbPool } from '../database/db';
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

@Injectable()
export class AuditService {
  constructor(private readonly repository: AuditRepository) {}

  async log(entry: Omit<AuditEntry, 'id' | 'createdAt'>) {
    return this.repository.write(entry as any);
  }

  async list(companyId: string) {
    const result = await dbPool.query(
      `SELECT id, company_id AS "companyId", actor_id AS "actorId", target_type AS "targetType", target_id AS "targetId", action, previous_state AS "previousState", new_state AS "newState", reason, metadata_json AS metadata, created_at AS "createdAt"
       FROM audit_events
       WHERE company_id = $1
       ORDER BY created_at DESC`,
      [companyId],
    );

    return result.rows;
  }

  async recordSensitiveAction(params: { companyId: string; actorId?: string; targetType: string; targetId: string; action: string; reason?: string; metadata?: Record<string, unknown>; previousState?: string; newState?: string }) {
    return this.log({
      companyId: params.companyId,
      actorId: params.actorId,
      targetType: params.targetType,
      targetId: params.targetId,
      action: params.action,
      previousState: params.previousState,
      newState: params.newState,
      reason: params.reason,
      metadata: params.metadata,
    });
  }
}
