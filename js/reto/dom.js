/* Utilidades para construir la interfaz sin innerHTML ni estilos en línea. */

const ESPACIO_SVG = "http://www.w3.org/2000/svg";

/* Copia una <template> y devuelve su elemento y un buscador de los hijos marcados con data-ref. */
export function clonarPlantilla(id) {
  const elemento = document.importNode(document.getElementById(id).content.firstElementChild, true);
  return { elemento, ref: nombre => elemento.querySelector(`[data-ref="${nombre}"]`) };
}

export function crearSvg(etiqueta, atributos = {}, ...hijos) {
  const elemento = document.createElementNS(ESPACIO_SVG, etiqueta);
  Object.entries(atributos).forEach(([nombre, valor]) => elemento.setAttribute(nombre, valor));
  elemento.append(...hijos);
  return elemento;
}

/* Retraso de las animaciones del mapa. Se asigna por CSSOM porque la CSP bloquea style="". */
export function retrasar(elemento, segundos) {
  elemento.style.setProperty("--d", `${segundos.toFixed(2)}s`);
  return elemento;
}
