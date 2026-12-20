import { app, BrowserWindow } from 'electron';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const directorioActual = path.dirname(fileURLToPath(import.meta.url));

function crearVentana() {
  const ventana = new BrowserWindow({
    width: 1000,
    height: 700,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  // SIN NODE_ENV SE ABRE EN DESARROLLO, IGUAL QUE EL BACKEND.
  const entorno = process.env.NODE_ENV || 'development';
  if (entorno === 'development') {
    const origen = process.env.ORIGEN_WEB || 'http://localhost:5173';
    ventana.loadURL(origen);
  } else {
    ventana.loadFile(path.join(directorioActual, '..', 'frontend', 'dist', 'index.html'));
  }
}

async function iniciar() {
  try {
    await app.whenReady();
    crearVentana();
  } catch (error) {
    console.error('No s\'ha pogut obrir la finestra:', error);
  }
}

iniciar();
