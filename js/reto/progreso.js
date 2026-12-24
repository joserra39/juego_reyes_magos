/* Estrellas de la cabecera. */
import { TOTAL_PASOS } from "./contenido.js";
import { clonarPlantilla } from "./dom.js";

const lista = document.getElementById("progreso");

export function pintarProgreso(completados, { enCurso }) {
  lista.setAttribute("aria-label", `Misión: ${completados} de ${TOTAL_PASOS} pasos completados`);
  lista.replaceChildren(...Array.from({ length: TOTAL_PASOS }, (_, indice) => {
    const { elemento } = clonarPlantilla("plantilla-estrella");
    if (indice < completados) elemento.className = "done";
    else if (indice === completados && enCurso) elemento.className = "now";
    return elemento;
  }));
}
