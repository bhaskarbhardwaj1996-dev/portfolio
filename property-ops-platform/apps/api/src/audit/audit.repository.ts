import { Injectable } from '@nestjs/common';
import { dbPool } from '../database/db';

@Injectable()
export class AuditRepository {
  async write(entry: { companyId: string; actorId?: string; targetType: string; targetId: string; action: string; previousState?: string; newState?: string; reason?: string; metadata?: Record<string, unknown> }) {
    const result = await dbPool.query(
      `INSERT INTO audit_events (company_id, actor_id, target_type, target_id, action, previous_state, new_state, reason, metadata_json)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING id, created_at`,
      [
        entry.companyId,
        entry.actorId ?? null,
        entry.targetType,
        entry.targetId,
        entry.action,
        entry.previousState ?? null,
        entry.newState ?? null,
        entry.reason ?? null,
        entry.metadata ?? {},
      ],
    );

    return result.rows[0];
  }
}
