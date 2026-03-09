import { Body, Controller, Get, Post } from '@nestjs/common';
import { TenantId } from '../../common/decorators/tenant.decorator';
import { ExamsService } from './exams.service';

@Controller('exams')
export class ExamsController {
  constructor(private readonly service: ExamsService) {}

  @Get()
  findAll(@TenantId() tenantId: string) {
    return this.service.findAll(tenantId);
  }

  @Post()
  create(@TenantId() tenantId: string, @Body() body: Record<string, unknown>) {
    return this.service.create({ ...body, tenantId });
  }
}
