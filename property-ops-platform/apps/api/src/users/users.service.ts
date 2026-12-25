import { Injectable } from '@nestjs/common';
import { dbPool } from '../database/db';

export interface AppUser {
  id: string;
  email: string;
  role: string;
  companyId: string;
}

@Injectable()
export class UsersService {
  async findByEmail(email: string): Promise<AppUser | undefined> {
    const result = await dbPool.query(
      `SELECT u.id, u.email, u.role, u.company_id AS "companyId"
       FROM users u
       WHERE u.email = $1 AND u.deleted_at IS NULL`,
      [email],
    );

    return result.rows[0] as AppUser | undefined;
  }

  async findById(id: string, companyId?: string) {
    const result = await dbPool.query(
      `SELECT u.id, u.email, u.role, u.company_id AS "companyId"
       FROM users u
       WHERE u.id = $1 AND ($2::uuid IS NULL OR u.company_id = $2::uuid) AND u.deleted_at IS NULL`,
      [id, companyId ?? null],
    );

    return result.rows[0] as AppUser | undefined;
  }

  async listForCompany(companyId: string) {
    const result = await dbPool.query(
      `SELECT u.id, u.email, u.role, u.company_id AS "companyId"
       FROM users u
       WHERE u.company_id = $1 AND u.deleted_at IS NULL`,
      [companyId],
    );

    return result.rows as AppUser[];
  }
}
