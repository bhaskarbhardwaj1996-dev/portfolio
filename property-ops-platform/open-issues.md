# Open Issues

## Foundation Hardening Remaining
1. Connect the API to a real PostgreSQL instance and execute the migration SQL.
2. Replace the mock login flow with a real authentication integration path.
3. Enforce tenant boundaries at the persistence layer instead of relying on headers alone.
4. Persist audit events instead of keeping them in memory.
5. Replace file validation-only handling with a real storage backend integration.

## Verification Notes
- Build and seed verification are currently passing.
- Runtime startup is currently passing.
- The health endpoint should be exercised in a shell that supports direct HTTP requests without interactive PowerShell wrapping.
