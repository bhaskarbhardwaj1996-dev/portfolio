"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const db_1 = require("../database/db");
let UsersService = class UsersService {
    async findByEmail(email) {
        const result = await db_1.dbPool.query(`SELECT u.id, u.email, u.role, u.company_id AS "companyId"
       FROM users u
       WHERE u.email = $1 AND u.deleted_at IS NULL`, [email]);
        return result.rows[0];
    }
    async findById(id, companyId) {
        const result = await db_1.dbPool.query(`SELECT u.id, u.email, u.role, u.company_id AS "companyId"
       FROM users u
       WHERE u.id = $1 AND ($2::uuid IS NULL OR u.company_id = $2::uuid) AND u.deleted_at IS NULL`, [id, companyId ?? null]);
        return result.rows[0];
    }
    async listForCompany(companyId) {
        const result = await db_1.dbPool.query(`SELECT u.id, u.email, u.role, u.company_id AS "companyId"
       FROM users u
       WHERE u.company_id = $1 AND u.deleted_at IS NULL`, [companyId]);
        return result.rows;
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)()
], UsersService);
//# sourceMappingURL=users.service.js.map