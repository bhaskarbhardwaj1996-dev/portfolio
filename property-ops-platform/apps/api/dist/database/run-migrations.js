"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const fs_1 = require("fs");
const path_1 = require("path");
const pg_1 = require("pg");
async function main() {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
        throw new Error('DATABASE_URL is required');
    }
    const client = new pg_1.Client({ connectionString });
    await client.connect();
    try {
        const migrationDir = (0, path_1.join)(__dirname, 'migrations', 'sql');
        const migrationFiles = (0, fs_1.readdirSync)(migrationDir).filter((file) => file.endsWith('.sql')).sort();
        for (const file of migrationFiles) {
            const sql = (0, fs_1.readFileSync)((0, path_1.join)(migrationDir, file), 'utf8');
            await client.query(sql);
            console.log(`Applied migration ${file}`);
        }
    }
    finally {
        await client.end();
    }
}
main().catch((error) => {
    console.error('Migration failed', error);
    process.exit(1);
});
//# sourceMappingURL=run-migrations.js.map