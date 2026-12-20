import type { Server } from 'node:http';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { app } from '../../backend/src/app.js';

let servidor: Server;
let urlBase = '';

beforeAll(async function () {
  servidor = await new Promise<Server>(function (resolve) {
    const servidorEscucha = app.listen(0, function () {
      resolve(servidorEscucha);
    });
  });

  const direccion = servidor.address();
  if (direccion === null || typeof direccion === 'string') {
    throw new Error("No s'ha pogut obtenir el port del servidor de proves");
  }
  urlBase = `http://127.0.0.1:${direccion.port}`;
});

afterAll(async function () {
  await new Promise<void>(function (resolve, reject) {
    servidor.close(function (error: Error | undefined) {
      if (error) {
        reject(error);
        return;
      }
      resolve();
    });
  });
});

describe('INT-001- integració del servidor HTTP', function () {
  it('INT-001- GET /api/v1/salud respon 200 amb estat ok per HTTP', async function () {
    const respuesta = await fetch(`${urlBase}/api/v1/salud`);

    expect(respuesta.status).toBe(200);
    expect(respuesta.headers.get('content-type')).toContain('application/json');
    const cos = await respuesta.json();
    expect(cos).toEqual({ estado: 'ok' });
  });
});
