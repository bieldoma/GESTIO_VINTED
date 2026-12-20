import { expect, test } from '@playwright/test';

test("INT-001- la pàgina inicial mostra la salut rebuda del backend", async function ({
  page,
}) {
  const errorsDeConsola: string[] = [];

  page.on('console', function (missatge) {
    if (missatge.type() === 'error') {
      errorsDeConsola.push(missatge.text());
    }
  });
  page.on('pageerror', function (error) {
    errorsDeConsola.push(error.message);
  });

  const esperaResposta = page.waitForResponse(function (resposta) {
    if (resposta.url().includes('/api/v1/salud') && resposta.request().method() === 'GET') {
      return true;
    }
    return false;
  });

  await page.goto('/');
  const resposta = await esperaResposta;

  expect(resposta.status()).toBe(200);
  const cos = await resposta.json();
  expect(cos).toEqual({ estado: 'ok' });

  await expect(page.getByRole('heading', { name: 'Gestió Vinted' })).toBeVisible();
  await expect(page.getByText('Estat del servidor: ok')).toBeVisible();
  expect(errorsDeConsola).toEqual([]);
});

test('INT-001- el proxy del frontend reenvia la salut del backend', async function ({ request }) {
  const resposta = await request.get('/api/v1/salud');

  expect(resposta.status()).toBe(200);
  const cos = await resposta.json();
  expect(cos).toEqual({ estado: 'ok' });
});
