import { Body, Controller, Get, Post } from '@nestjs/common';
import { TenantId } from '../../common/decorators/tenant.decorator';
import { TenantsService } from './tenants.service';

@Controller('tenants')
export class TenantsController {
  constructor(private readonly service: TenantsService) {}

  @Get()
  findAll(@TenantId() tenantId: string) {
    return this.service.findAll(tenantId);
  }

  @Post()
  create(@TenantId() tenantId: string, @Body() body: Record<string, unknown>) {
    return this.service.create({ ...body, tenantId });
  }
}
