import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';
import { Client } from 'pg';

async function main() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL is required');
  }

  const client = new Client({ connectionString });
  await client.connect();

  try {
    const migrationDir = join(__dirname, 'migrations', 'sql');
    const migrationFiles = readdirSync(migrationDir).filter((file) => file.endsWith('.sql')).sort();

    for (const file of migrationFiles) {
      const sql = readFileSync(join(migrationDir, file), 'utf8');
      await client.query(sql);
      console.log(`Applied migration ${file}`);
    }
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error('Migration failed', error);
  process.exit(1);
});
