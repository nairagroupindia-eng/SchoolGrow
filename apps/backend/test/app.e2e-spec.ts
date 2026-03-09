import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/api/v1/tenants (GET)', () => {
    return request(app.getHttpServer()).get('/api/v1/tenants').set('x-tenant-id', 'tenant-1').expect(200);
  });

  afterAll(async () => {
    await app.close();
  });
});
