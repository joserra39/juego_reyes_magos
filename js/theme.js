/* Tema de colores del sitio: rosa (por defecto) o azul. Los tonos viven en css/base.css. */

const COLOR_BARRA = { rosa: "#521640", azul: "#0b2a5b" };

export function aplicarTema(tema) {
  const nombre = tema === "azul" ? "azul" : "rosa";
  document.body.classList.toggle("azul", nombre === "azul");
  document.querySelector('meta[name="theme-color"]').content = COLOR_BARRA[nombre];
}
