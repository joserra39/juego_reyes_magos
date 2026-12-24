/* Temas de color del reto. Los tonos viven en css/temas.css. */

/* Color de la barra del navegador para cada tema. */
const COLOR_BARRA = {
  rosa: "#521640",
  azul: "#0b2a5b",
  verde: "#0c3b29",
  amarillo: "#ffd338",
  arcoiris: "#33206b"
};

export function aplicarTema(tema) {
  document.body.dataset.tema = tema;
  document.querySelector('meta[name="theme-color"]').content = COLOR_BARRA[tema];
}
