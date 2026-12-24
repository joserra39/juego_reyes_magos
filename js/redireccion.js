/* Compatibilidad con los QR ya impresos: antes el juego vivía en index.html?d=...
   Si la home recibe ese parámetro, se abre el reto conservando los datos. */
import { PAGINA_RETO, PARAMETRO_DATOS } from "./config.js";

if (new URLSearchParams(location.search).has(PARAMETRO_DATOS)) {
  const destino = new URL(PAGINA_RETO, location.href);
  destino.search = location.search;
  location.replace(destino.href);
}
