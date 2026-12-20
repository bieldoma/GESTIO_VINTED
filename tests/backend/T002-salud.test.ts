import { describe, expect, it } from 'vitest';
import request from 'supertest';
import { app } from '../../backend/src/app.js';

describe('T002- salut del backend', function () {
  it('T002- GET /api/v1/salud respon 200 amb estat ok', async function () {
    const respuesta = await request(app).get('/api/v1/salud');

    expect(respuesta.status).toBe(200);
    expect(respuesta.body).toEqual({ estado: 'ok' });
  });
});
