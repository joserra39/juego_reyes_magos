/* Limpia los datos descifrados y aplica los valores por defecto. */
import { LONGITUD_MAXIMA, SEGUNDOS, esCodigoValido, esPalabraValida } from "../validation.js";

const PALABRA_POR_DEFECTO = "REYES";
const CARPETA_RESPALDO = "img/nina/";

export function prepararDatos(datos) {
  return {
    nombre: limpiar(datos.nombre, "valiente", LONGITUD_MAXIMA.nombre),
    peluche: limpiar(datos.peluche, "tu peluche", LONGITUD_MAXIMA.peluche),
    lugar: limpiar(datos.lugar, "donde los Reyes lo han escondido", LONGITUD_MAXIMA.lugar),
    palabra: prepararPalabra(datos.palabra),
    segundos: prepararSegundos(datos.segundos),
    carpetas: carpetasDeImagenes(datos),
    tema: datos.tema
  };
}

function limpiar(valor, porDefecto, maximo) {
  const texto = String(valor ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, maximo);
  return texto || porDefecto;
}

function prepararPalabra(valor) {
  const palabra = limpiar(valor, PALABRA_POR_DEFECTO, 20).toUpperCase().replace(/[^A-ZÑÁÉÍÓÚÜ]/g, "");
  return esPalabraValida(palabra) ? palabra : PALABRA_POR_DEFECTO;
}

function prepararSegundos(valor) {
  const segundos = parseInt(valor, 10) || SEGUNDOS.porDefecto;
  return Math.min(SEGUNDOS.maximo, Math.max(SEGUNDOS.minimo, segundos));
}

/* Carpetas donde buscar cada imagen, por orden: código personal, niña/niño y respaldo. */
function carpetasDeImagenes({ mejora, imagenes }) {
  const codigo = String(mejora ?? "").trim();
  const general = imagenes === "nino" ? "img/nino/" : "img/nina/";
  const carpetas = [general, CARPETA_RESPALDO];
  if (esCodigoValido(codigo)) carpetas.unshift(`img/${codigo}/`);
  return [...new Set(carpetas)];
}
