/* Se muestra antes de cada pista y antes de la palabra secreta. */
import { CONTENIDO } from "./contenido.js";
import { clonarPlantilla } from "./dom.js";
import { pintarMapa } from "./mapa.js";

export function crearPantallaMapa(paso, { alSeguir }) {
  const { elemento, ref } = clonarPlantilla("plantilla-mapa");
  const { titulo, texto, boton } = textosDelPaso(paso);

  ref("titulo").textContent = titulo;
  ref("texto").textContent = texto;
  ref("seguir").textContent = boton;
  ref("seguir").addEventListener("click", alSeguir);
  pintarMapa(ref, paso - 1);
  return { elemento };
}

function textosDelPaso(paso) {
  const pistas = CONTENIDO.pistas.length;
  const trofeos = paso - 1;
  if (paso === 1) {
    return { titulo: "🗺️ ¡Empieza la aventura!", texto: "Sigue las huellas hasta la primera pista.", boton: "¡Vamos! 👣" };
  }
  if (paso <= pistas) {
    return {
      titulo: `🗺️ Pista ${paso} de ${pistas}`,
      texto: `Llevas ${trofeos} ${trofeos === 1 ? "trofeo" : "trofeos"} 🏆. ¡Sigue las huellas!`,
      boton: "¡Vamos! 👣"
    };
  }
  return {
    titulo: "🧩 ¡El último paso!",
    texto: `¡Ya tienes ${trofeos} trofeos 🏆! Ahora forma la palabra secreta.`,
    boton: "¡Al puzle final! 🧩"
  };
}
