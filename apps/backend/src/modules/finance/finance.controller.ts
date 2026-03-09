import { Body, Controller, Get, Post } from '@nestjs/common';
import { TenantId } from '../../common/decorators/tenant.decorator';
import { FinanceService } from './finance.service';

@Controller('finance')
export class FinanceController {
  constructor(private readonly service: FinanceService) {}

  @Get()
  findAll(@TenantId() tenantId: string) {
    return this.service.findAll(tenantId);
  }

  @Post()
  create(@TenantId() tenantId: string, @Body() body: Record<string, unknown>) {
    return this.service.create({ ...body, tenantId });
  }
}
