"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeedService = void 0;
const crypto_1 = require("crypto");
const common_1 = require("@nestjs/common");
const db_1 = require("./db");
const _001_core_schema_1 = require("./migrations/001-core-schema");
let SeedService = class SeedService {
    async seed() {
        await (0, _001_core_schema_1.applyCoreSchemaMigration)();
        const companyId = (0, crypto_1.randomUUID)();
        const companyResult = await db_1.dbPool.query(`INSERT INTO companies (id, name, slug, status, settings_json)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name
       RETURNING id, name, slug`, [companyId, 'Horizon Property Group', 'horizon-property-group', 'active', {}]);
        const company = companyResult.rows[0] ?? { id: companyId, name: 'Horizon Property Group', slug: 'horizon-property-group' };
        const propertyIds = [(0, crypto_1.randomUUID)(), (0, crypto_1.randomUUID)(), (0, crypto_1.randomUUID)()];
        const propertyResult = await db_1.dbPool.query(`INSERT INTO properties (id, company_id, name, code, status)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (id) DO NOTHING
       RETURNING id, name`, [propertyIds[0], company.id, 'North Tower', 'NT-01', 'active']);
        await db_1.dbPool.query(`INSERT INTO properties (id, company_id, name, code, status)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (id) DO NOTHING`, [propertyIds[1], company.id, 'Riverside Residence', 'RR-01', 'active']);
        await db_1.dbPool.query(`INSERT INTO properties (id, company_id, name, code, status)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (id) DO NOTHING`, [propertyIds[2], company.id, 'Harbor Offices', 'HO-01', 'active']);
        const userIds = [(0, crypto_1.randomUUID)(), (0, crypto_1.randomUUID)()];
        const userResult = await db_1.dbPool.query(`INSERT INTO users (id, company_id, email, full_name, role, status)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (email) DO NOTHING
       RETURNING id, email, role`, [userIds[0], company.id, 'admin@horizon.example', 'Super Admin', 'super_admin', 'active']);
        await db_1.dbPool.query(`INSERT INTO users (id, company_id, email, full_name, role, status)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (email) DO NOTHING`, [userIds[1], company.id, 'manager@horizon.example', 'Property Manager', 'property_manager', 'active']);
        await db_1.dbPool.query(`INSERT INTO role_assignments (id, company_id, user_id, role, scope)
       VALUES ($1, $2, $3, $4, $5), ($6, $2, $7, $8, $9)
       ON CONFLICT (id) DO NOTHING`, [
            (0, crypto_1.randomUUID)(), company.id, userIds[0], 'super_admin', 'tenant',
            (0, crypto_1.randomUUID)(), company.id, userIds[1], 'property_manager', 'tenant',
        ]);
        return {
            company,
            properties: propertyResult.rows,
            users: userResult.rows,
        };
    }
};
exports.SeedService = SeedService;
exports.SeedService = SeedService = __decorate([
    (0, common_1.Injectable)()
], SeedService);
//# sourceMappingURL=seed.service.js.map