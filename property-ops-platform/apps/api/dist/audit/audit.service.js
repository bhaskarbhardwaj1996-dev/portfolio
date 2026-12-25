"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditService = void 0;
const common_1 = require("@nestjs/common");
const db_1 = require("../database/db");
const audit_repository_1 = require("./audit.repository");
let AuditService = class AuditService {
    repository;
    constructor(repository) {
        this.repository = repository;
    }
    async log(entry) {
        return this.repository.write(entry);
    }
    async list(companyId) {
        const result = await db_1.dbPool.query(`SELECT id, company_id AS "companyId", actor_id AS "actorId", target_type AS "targetType", target_id AS "targetId", action, previous_state AS "previousState", new_state AS "newState", reason, metadata_json AS metadata, created_at AS "createdAt"
       FROM audit_events
       WHERE company_id = $1
       ORDER BY created_at DESC`, [companyId]);
        return result.rows;
    }
    async recordSensitiveAction(params) {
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
};
exports.AuditService = AuditService;
exports.AuditService = AuditService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [audit_repository_1.AuditRepository])
], AuditService);
//# sourceMappingURL=audit.service.js.map