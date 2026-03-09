export type TenantContext = { tenantId: string; role: string };

export const buildTenantHeaders = (ctx: TenantContext) => ({
  'x-tenant-id': ctx.tenantId,
  'x-role': ctx.role
});
