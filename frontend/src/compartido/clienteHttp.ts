//=====================
// CLIENTE HTTP
//=====================

interface RespuestaSalud {
  estado: string;
}

export async function obtenerSalud(): Promise<RespuestaSalud> {
  let respuesta: Response;

  // LA COOKIE DE SESIÓN VIAJA EN TODAS LAS PETICIONES.
  try {
    respuesta = await fetch('/api/v1/salud', {
      credentials: 'include',
      headers: { Accept: 'application/json' },
    });
  } catch {
    throw new Error('No s\'ha pogut connectar amb el servidor');
  }

  if (!respuesta.ok) {
    throw new Error(`El servidor ha respost ${respuesta.status}`);
  }

  const datos: RespuestaSalud = await respuesta.json();
  return datos;
}
