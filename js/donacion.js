/* Asigna la dirección de donación a todos los enlaces marcados con data-donacion. */
import { URL_DONACION } from "./config.js";

document.querySelectorAll("a[data-donacion]").forEach(enlace => {
  enlace.href = URL_DONACION;
});
