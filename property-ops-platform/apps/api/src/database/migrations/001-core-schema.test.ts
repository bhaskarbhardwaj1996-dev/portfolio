import { applyCoreSchemaMigration } from './001-core-schema';

describe('core schema migration', () => {
  it('applies without throwing when database is configured', async () => {
    await expect(applyCoreSchemaMigration()).resolves.toBeUndefined();
  });
});
