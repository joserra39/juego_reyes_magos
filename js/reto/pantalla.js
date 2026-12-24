/* Cambia la pantalla visible. Cada pantalla es { elemento, alSalir? }. */

const contenedor = document.getElementById("app");
let pantallaActual = null;

export function mostrarPantalla(pantalla) {
  pantallaActual?.alSalir?.();
  pantallaActual = pantalla;
  contenedor.replaceChildren(pantalla.elemento);
  contenedor.scrollTo(0, 0);
  pantalla.elemento.querySelector("h2").focus({ preventScroll: true });
}
