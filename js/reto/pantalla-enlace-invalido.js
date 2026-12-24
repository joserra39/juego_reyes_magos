import { clonarPlantilla } from "./dom.js";

export function crearPantallaEnlaceInvalido({ faltaEnlace }) {
  const { elemento, ref } = clonarPlantilla("plantilla-enlace-invalido");
  ref("texto").textContent = faltaEnlace
    ? "Para jugar necesitas un enlace personalizado."
    : "Este enlace no es válido. Escanea el código QR original o crea un enlace nuevo.";
  return { elemento };
}
