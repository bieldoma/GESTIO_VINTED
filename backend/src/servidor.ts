import 'dotenv/config';
import { app } from './app.js';
import { logger } from './compartido/logger.js';

const puertoTexto = process.env.PORT;
let puerto = 3000;
if (puertoTexto !== undefined && puertoTexto !== '') {
  puerto = Number(puertoTexto);
}

app.listen(puerto, function alEscuchar() {
  logger.info({ puerto }, 'Servidor iniciado');
});
