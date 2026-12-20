import type { ErrorRequestHandler } from 'express';
import { logger } from './logger.js';

export const manejadorErrores: ErrorRequestHandler = function manejadorErrores(
  error,
  solicitud,
  respuesta,
  siguiente,
) {
  if (respuesta.headersSent) {
    siguiente(error);
    return;
  }

  logger.error({ err: error }, 'Error no controlado en la peticion');

  respuesta.status(500).json({
    error: {
      codigo: 'ERROR_INTERNO',
      mensaje: 'Error intern del servidor',
      detalles: [],
    },
  });
};
