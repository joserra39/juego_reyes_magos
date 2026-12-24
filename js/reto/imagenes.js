/* Crea una imagen que prueba cada carpeta por orden; si no está en ninguna, se oculta. */
export function crearImagen(carpetas, archivo, alt, { prioritaria = false } = {}) {
  const pendientes = carpetas.map(carpeta => carpeta + archivo);
  const imagen = document.createElement("img");
  imagen.alt = alt;
  imagen.decoding = "async";
  if (prioritaria) imagen.setAttribute("fetchpriority", "high");
  else imagen.loading = "lazy";

  const probarSiguiente = () => {
    if (pendientes.length) imagen.src = pendientes.shift();
    else imagen.hidden = true;
  };
  imagen.addEventListener("error", probarSiguiente);
  probarSiguiente();
  return imagen;
}
