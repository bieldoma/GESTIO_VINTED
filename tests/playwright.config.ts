import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from '@playwright/test';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const usarServidoresExternos = process.env.E2E_SERVIDORES_EXTERNOS === '1';

let servidoresWeb;
if (usarServidoresExternos) {
  servidoresWeb = undefined;
} else {
  servidoresWeb = [
    {
      command: 'pnpm --filter @gestio-vinted/backend exec tsx src/servidor.ts',
      cwd: raiz,
      url: 'http://localhost:3000/api/v1/salud',
    },
    {
      command: 'pnpm --filter @gestio-vinted/frontend dev',
      cwd: raiz,
      url: 'http://localhost:5173',
    },
  ];
}

export default defineConfig({
  testDir: './e2e',
  use: {
    baseURL: process.env.URL_BASE ?? 'http://localhost:5173',
  },
  webServer: servidoresWeb,
});
