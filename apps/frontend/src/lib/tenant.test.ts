import { describe, expect, it } from 'vitest';
import { buildTenantHeaders } from './tenant';

describe('tenant headers', () => {
  it('builds tenant-aware headers', () => {
    expect(buildTenantHeaders({ tenantId: 't1', role: 'School Admin' })).toEqual({
      'x-tenant-id': 't1',
      'x-role': 'School Admin'
    });
  });
});
