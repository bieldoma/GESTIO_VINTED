import { expect, test } from '@playwright/test';

test("T003- la pàgina inicial carrega, mostra l'estat de salut i no té errors de consola", async ({
  page,
}) => {
  const errorsDeConsola: string[] = [];

  page.on('console', (missatge) => {
    if (missatge.type() === 'error') {
      errorsDeConsola.push(missatge.text());
    }
  });
  page.on('pageerror', (error) => {
    errorsDeConsola.push(error.message);
  });

  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Gestió Vinted' })).toBeVisible();
  await expect(page.getByText('Estat del servidor: ok')).toBeVisible();
  expect(errorsDeConsola).toEqual([]);
});
