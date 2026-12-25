"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dbPool = void 0;
exports.withTenantContext = withTenantContext;
exports.queryWithTenant = queryWithTenant;
const pg_1 = require("pg");
function getDatabaseConfig() {
    const connectionString = process.env.DATABASE_URL ?? 'postgresql://postgres:postgres@localhost:5432/property_ops';
    return { connectionString };
}
exports.dbPool = new pg_1.Pool(getDatabaseConfig());
async function withTenantContext(companyId, queryFn) {
    const client = await exports.dbPool.connect();
    try {
        await client.query('SELECT set_config($1, $2, true)', ['app.current_company_id', companyId]);
        return await queryFn(client);
    }
    finally {
        client.release();
    }
}
async function queryWithTenant(companyId, text, params = []) {
    return withTenantContext(companyId, async (client) => client.query(text, params));
}
//# sourceMappingURL=db.js.map