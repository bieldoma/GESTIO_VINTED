import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/db/*.ts',
  out: './migraciones',
  dbCredentials: {
    url: process.env.DATABASE_URL ?? '',
  },
});
