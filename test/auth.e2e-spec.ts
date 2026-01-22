import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('Authentication System (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    app.close();
  });

  it('handles a signup request', () => {
    const email_ = 'adasdasd4a@adas.com';
    return request(app.getHttpServer())
      .post('/auth/signup')
      .send({ email: email_, password: 'asdasdsa' })
      .expect(201)
      .then((res) => {
        const { id, email } = res.body;
        expect(id).toBeDefined();
        expect(email).toEqual(email_);
      });
  });

  it('signup as a new user then get the currently logged in user', async () => {
    const email = 'adasdasd4a@adas.com';

    const agent = request.agent(app.getHttpServer());

    await agent
      .post('/auth/signup')
      .send({ email, password: 'asdasdsa' })
      .expect(201);

    await agent
      .get('/auth/whoami')
      .expect(200)
      .then((res) => {
        expect(res.body.email).toEqual(email);
      });
  });
});
