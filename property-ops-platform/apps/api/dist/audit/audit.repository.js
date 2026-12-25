"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditRepository = void 0;
const common_1 = require("@nestjs/common");
const db_1 = require("../database/db");
let AuditRepository = class AuditRepository {
    async write(entry) {
        const result = await db_1.dbPool.query(`INSERT INTO audit_events (company_id, actor_id, target_type, target_id, action, previous_state, new_state, reason, metadata_json)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING id, created_at`, [
            entry.companyId,
            entry.actorId ?? null,
            entry.targetType,
            entry.targetId,
            entry.action,
            entry.previousState ?? null,
            entry.newState ?? null,
            entry.reason ?? null,
            entry.metadata ?? {},
        ]);
        return result.rows[0];
    }
};
exports.AuditRepository = AuditRepository;
exports.AuditRepository = AuditRepository = __decorate([
    (0, common_1.Injectable)()
], AuditRepository);
//# sourceMappingURL=audit.repository.js.map