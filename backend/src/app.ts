import express from 'express';
import { pinoHttp } from 'pino-http';
import { logger } from './compartido/logger.js';
import { manejadorErrores } from './compartido/manejadorErrores.js';
import { saludRutas } from './modulos/salud/saludRutas.js';

export const app = express();

app.use(express.json({ limit: '1mb' }));
app.use(pinoHttp({ logger }));

app.use('/api/v1', saludRutas);

app.use(manejadorErrores);
