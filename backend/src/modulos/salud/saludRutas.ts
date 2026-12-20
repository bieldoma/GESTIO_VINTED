import { Router, type Request, type Response } from 'express';

export const saludRutas = Router();

function obtenerSalud(solicitud: Request, respuesta: Response): void {
  respuesta.status(200).json({ estado: 'ok' });
}

saludRutas.get('/salud', obtenerSalud);
