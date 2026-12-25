import { Injectable } from '@nestjs/common';
import { dbPool } from '../database/db';

@Injectable()
export class PropertiesService {
  async listForCompany(companyId: string) {
    const result = await dbPool.query(
      `SELECT id, company_id AS "companyId", name, code, status
       FROM properties
       WHERE company_id = $1 AND deleted_at IS NULL
       ORDER BY name`,
      [companyId],
    );

    return result.rows;
  }
}
