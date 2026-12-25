import { Pool, PoolClient } from 'pg';

function getDatabaseConfig() {
  const connectionString = process.env.DATABASE_URL ?? 'postgresql://postgres:postgres@localhost:5432/property_ops';
  return { connectionString };
}

export const dbPool = new Pool(getDatabaseConfig());

export async function withTenantContext<T>(companyId: string, queryFn: (client: PoolClient) => Promise<T>) {
  const client = await dbPool.connect();
  try {
    await client.query('SELECT set_config($1, $2, true)', ['app.current_company_id', companyId]);
    return await queryFn(client);
  } finally {
    client.release();
  }
}

export async function queryWithTenant<T>(companyId: string, text: string, params: unknown[] = []) {
  return withTenantContext(companyId, async (client) => client.query(text, params));
}
