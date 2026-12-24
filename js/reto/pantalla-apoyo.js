/* Pantalla para los mayores, opcional y separada del juego: invita a hacer una donación. */
import { URL_DONACION } from "../config.js";
import { CONTENIDO } from "./contenido.js";
import { clonarPlantilla } from "./dom.js";
import { crearImagen } from "./imagenes.js";

export function crearPantallaApoyo(datos, { alVolver }) {
  const { elemento, ref } = clonarPlantilla("plantilla-apoyo");
  const { img, alt } = CONTENIDO.final;

  ref("portada").append(crearImagen(datos.carpetas, img, alt, { prioritaria: true }));
  ref("donar").href = URL_DONACION;
  ref("volver").addEventListener("click", alVolver);
  return { elemento };
}
