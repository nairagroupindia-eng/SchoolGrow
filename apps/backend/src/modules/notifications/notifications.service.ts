import { randomUUID } from 'crypto';
import { Injectable } from '@nestjs/common';

@Injectable()
export class NotificationsService {
  private readonly records: Record<string, unknown>[] = [];

  findAll(tenantId: string) {
    return this.records.filter((record) => record.tenantId === tenantId);
  }

  create(payload: Record<string, unknown>) {
    const record = { id: randomUUID(), ...payload };
    this.records.push(record);
    return record;
  }
}
