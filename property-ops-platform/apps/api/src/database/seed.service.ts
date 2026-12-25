import { randomUUID } from 'crypto';
import { Injectable } from '@nestjs/common';
import { dbPool } from './db';
import { applyCoreSchemaMigration } from './migrations/001-core-schema';

@Injectable()
export class SeedService {
  async seed() {
    await applyCoreSchemaMigration();

    const companyId = randomUUID();
    const companyResult = await dbPool.query(
      `INSERT INTO companies (id, name, slug, status, settings_json)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name
       RETURNING id, name, slug`,
      [companyId, 'Horizon Property Group', 'horizon-property-group', 'active', {}],
    );

    const company = companyResult.rows[0] ?? { id: companyId, name: 'Horizon Property Group', slug: 'horizon-property-group' };

    const propertyIds = [randomUUID(), randomUUID(), randomUUID()];
    const propertyResult = await dbPool.query(
      `INSERT INTO properties (id, company_id, name, code, status)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (id) DO NOTHING
       RETURNING id, name`,
      [propertyIds[0], company.id, 'North Tower', 'NT-01', 'active'],
    );
    await dbPool.query(
      `INSERT INTO properties (id, company_id, name, code, status)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (id) DO NOTHING`,
      [propertyIds[1], company.id, 'Riverside Residence', 'RR-01', 'active'],
    );
    await dbPool.query(
      `INSERT INTO properties (id, company_id, name, code, status)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (id) DO NOTHING`,
      [propertyIds[2], company.id, 'Harbor Offices', 'HO-01', 'active'],
    );

    const userIds = [randomUUID(), randomUUID()];
    const userResult = await dbPool.query(
      `INSERT INTO users (id, company_id, email, full_name, role, status)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (email) DO NOTHING
       RETURNING id, email, role`,
      [userIds[0], company.id, 'admin@horizon.example', 'Super Admin', 'super_admin', 'active'],
    );
    await dbPool.query(
      `INSERT INTO users (id, company_id, email, full_name, role, status)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (email) DO NOTHING`,
      [userIds[1], company.id, 'manager@horizon.example', 'Property Manager', 'property_manager', 'active'],
    );

    await dbPool.query(
      `INSERT INTO role_assignments (id, company_id, user_id, role, scope)
       VALUES ($1, $2, $3, $4, $5), ($6, $2, $7, $8, $9)
       ON CONFLICT (id) DO NOTHING`,
      [
        randomUUID(), company.id, userIds[0], 'super_admin', 'tenant',
        randomUUID(), company.id, userIds[1], 'property_manager', 'tenant',
      ],
    );

    return {
      company,
      properties: propertyResult.rows,
      users: userResult.rows,
    };
  }
}
