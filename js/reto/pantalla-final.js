import { CONTENIDO, rellenar } from "./contenido.js";
import { clonarPlantilla } from "./dom.js";
import { crearImagen } from "./imagenes.js";
import { leer } from "./voz.js";

export function crearPantallaFinal(datos, { alRepetir, alApoyar }) {
  const { elemento, ref } = clonarPlantilla("plantilla-final");
  const { img, alt, texto } = CONTENIDO.final;
  const felicitacion = rellenar(texto, datos);

  ref("portada").append(crearImagen(datos.carpetas, img, alt, { prioritaria: true }));
  ref("texto").textContent = felicitacion;
  ref("escuchar").addEventListener("click", () => leer(felicitacion));
  ref("repetir").addEventListener("click", alRepetir);
  ref("apoyar").addEventListener("click", alApoyar);
  leer(felicitacion);
  return { elemento };
}
