import { Pool, PoolClient } from 'pg';
export declare const dbPool: Pool;
export declare function withTenantContext<T>(companyId: string, queryFn: (client: PoolClient) => Promise<T>): Promise<T>;
export declare function queryWithTenant<T>(companyId: string, text: string, params?: unknown[]): Promise<import("pg").QueryResult<any>>;
//# sourceMappingURL=db.d.ts.map