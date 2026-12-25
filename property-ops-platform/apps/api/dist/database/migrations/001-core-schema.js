"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyCoreSchemaMigration = applyCoreSchemaMigration;
const fs_1 = require("fs");
const path_1 = require("path");
const db_1 = require("../db");
async function applyCoreSchemaMigration() {
    const sql = (0, fs_1.readFileSync)((0, path_1.join)(__dirname, 'sql', '001-create-core-schema.sql'), 'utf8');
    await db_1.dbPool.query(sql);
}
//# sourceMappingURL=001-core-schema.js.map