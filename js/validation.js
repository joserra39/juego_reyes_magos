/* Reglas de los datos de la misión, compartidas por el generador y el reto. */

export const LONGITUD_MAXIMA = { nombre: 40, peluche: 40, lugar: 80 };
export const SEGUNDOS = { minimo: 5, maximo: 300, porDefecto: 30 };

export const esPalabraValida = palabra => /^[A-ZÑÁÉÍÓÚÜ]{5}$/.test(palabra);
export const esCodigoValido = codigo => /^[A-Za-z0-9]{20}$/.test(codigo);

function sonSegundosValidos(texto) {
  const segundos = Number(texto);
  return Number.isInteger(segundos) && segundos >= SEGUNDOS.minimo && segundos <= SEGUNDOS.maximo;
}

/* Se comprueban en este orden y se informa solo del primer error. */
const REGLAS = [
  {
    campo: "nombre",
    cumple: ({ nombre }) => Boolean(nombre),
    mensaje: "El nombre es obligatorio."
  },
  {
    campo: "nombre",
    cumple: ({ nombre }) => nombre.length <= LONGITUD_MAXIMA.nombre,
    mensaje: `El nombre no puede tener más de ${LONGITUD_MAXIMA.nombre} caracteres.`
  },
  {
    campo: "lugar",
    cumple: ({ lugar }) => Boolean(lugar),
    mensaje: "Indica dónde está el tesoro."
  },
  {
    campo: "lugar",
    cumple: ({ lugar }) => lugar.length <= LONGITUD_MAXIMA.lugar,
    mensaje: `El lugar del tesoro no puede tener más de ${LONGITUD_MAXIMA.lugar} caracteres.`
  },
  {
    campo: "peluche",
    cumple: ({ peluche }) => peluche.length <= LONGITUD_MAXIMA.peluche,
    mensaje: `El peluche no puede tener más de ${LONGITUD_MAXIMA.peluche} caracteres.`
  },
  {
    campo: "palabra",
    cumple: ({ palabra }) => !palabra || esPalabraValida(palabra),
    mensaje: "La palabra secreta debe tener exactamente 5 letras, sin espacios ni números."
  },
  {
    campo: "mejora",
    cumple: ({ mejora }) => !mejora || esCodigoValido(mejora),
    mensaje: "El código personal secreto debe tener exactamente 20 letras y números, sin espacios ni símbolos."
  },
  {
    campo: "segundos",
    cumple: ({ segundos }) => !segundos || sonSegundosValidos(segundos),
    mensaje: `Los segundos deben ser un número entre ${SEGUNDOS.minimo} y ${SEGUNDOS.maximo}.`
  }
];

/* Devuelve { campo, mensaje } con el primer error, o null si todo es correcto. */
export function validarFormulario(datos) {
  const incumplida = REGLAS.find(regla => !regla.cumple(datos));
  return incumplida ? { campo: incumplida.campo, mensaje: incumplida.mensaje } : null;
}
