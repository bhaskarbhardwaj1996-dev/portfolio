"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const _001_core_schema_1 = require("./001-core-schema");
describe('core schema migration', () => {
    it('applies without throwing when database is configured', async () => {
        await expect((0, _001_core_schema_1.applyCoreSchemaMigration)()).resolves.toBeUndefined();
    });
});
//# sourceMappingURL=001-core-schema.test.js.map