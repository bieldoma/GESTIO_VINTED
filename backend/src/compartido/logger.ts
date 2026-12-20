import pino, { type Level } from 'pino';

let nivel: Level = 'debug';
if (process.env.NODE_ENV === 'production') {
  nivel = 'info';
}

export const logger = pino({ level: nivel });
