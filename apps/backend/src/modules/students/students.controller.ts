import { Body, Controller, Get, Post } from '@nestjs/common';
import { TenantId } from '../../common/decorators/tenant.decorator';
import { StudentsService } from './students.service';

@Controller('students')
export class StudentsController {
  constructor(private readonly service: StudentsService) {}

  @Get()
  findAll(@TenantId() tenantId: string) {
    return this.service.findAll(tenantId);
  }

  @Post()
  create(@TenantId() tenantId: string, @Body() body: Record<string, unknown>) {
    return this.service.create({ ...body, tenantId });
  }
}
