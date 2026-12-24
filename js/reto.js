/* Entrada del reto: descifra el parámetro "d" del enlace y arranca el juego.
   Recuerda: la clave está en el cliente (ver crypto.js); es ofuscación, no seguridad. */
import { PARAMETRO_DATOS } from "./config.js";
import { descifrar, hayCifradoDisponible } from "./crypto.js";
import { iniciarJuego } from "./reto/juego.js";
import { prepararDatos } from "./reto/parametros.js";
import { crearPantallaEnlaceInvalido } from "./reto/pantalla-enlace-invalido.js";
import { mostrarPantalla } from "./reto/pantalla.js";
import { aplicarTema } from "./theme.js";

async function leerDatosDelEnlace() {
  const parametro = new URLSearchParams(location.search).get(PARAMETRO_DATOS);
  if (!parametro) return { faltaEnlace: true };
  try {
    return { datos: prepararDatos(await descifrar(parametro)) };
  } catch {
    return { faltaEnlace: false };
  }
}

async function arrancar() {
  /* Sin conexión segura no se puede descifrar: contexto-seguro.js ya muestra el aviso. */
  if (!hayCifradoDisponible()) return;
  const { datos, faltaEnlace } = await leerDatosDelEnlace();
  if (!datos) {
    mostrarPantalla(crearPantallaEnlaceInvalido({ faltaEnlace }));
    return;
  }
  aplicarTema(datos.tema);
  iniciarJuego(datos);
}

arrancar();
