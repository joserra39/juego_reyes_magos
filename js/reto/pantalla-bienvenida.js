import { CONTENIDO, rellenar } from "./contenido.js";
import { clonarPlantilla } from "./dom.js";
import { crearImagen } from "./imagenes.js";
import { leer } from "./voz.js";

export function crearPantallaBienvenida(datos, { alAceptar }) {
  const { elemento, ref } = clonarPlantilla("plantilla-bienvenida");
  const { img, alt, texto } = CONTENIDO.bienvenida;
  const saludo = rellenar(texto, datos);

  ref("portada").append(crearImagen(datos.carpetas, img, alt, { prioritaria: true }));
  ref("texto").textContent = saludo;
  ref("escuchar").addEventListener("click", () => leer(saludo));
  ref("aceptar").addEventListener("click", alAceptar);
  return { elemento };
}
