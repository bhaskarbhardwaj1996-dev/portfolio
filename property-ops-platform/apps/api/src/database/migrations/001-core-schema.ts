import { readFileSync } from 'fs';
import { join } from 'path';
import { dbPool } from '../db';

export async function applyCoreSchemaMigration() {
  const sql = readFileSync(join(__dirname, 'sql', '001-create-core-schema.sql'), 'utf8');
  await dbPool.query(sql);
}
