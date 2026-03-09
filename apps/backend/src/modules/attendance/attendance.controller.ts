import { Body, Controller, Get, Post } from '@nestjs/common';
import { TenantId } from '../../common/decorators/tenant.decorator';
import { AttendanceService } from './attendance.service';

@Controller('attendance')
export class AttendanceController {
  constructor(private readonly service: AttendanceService) {}

  @Get()
  findAll(@TenantId() tenantId: string) {
    return this.service.findAll(tenantId);
  }

  @Post()
  create(@TenantId() tenantId: string, @Body() body: Record<string, unknown>) {
    return this.service.create({ ...body, tenantId });
  }
}
