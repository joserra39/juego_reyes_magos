/* Dibujo, descarga e impresión del código QR.
   La librería vendor/qrcode.js es un script clásico que publica "qrcode" en el ámbito global. */

const CORRECCION_ERRORES = "M";
const LADO_CELDA = 10;
const CELDAS_MARGEN = 4;
const ALTO_ROTULO = 70;
const FUENTE_ROTULO = { maxima: 36, minima: 14, paso: 2 };

export function dibujarQR(lienzo, texto, rotulo) {
  const qr = crearQR(texto);
  const lado = (qr.getModuleCount() + CELDAS_MARGEN * 2) * LADO_CELDA;
  lienzo.width = lado;
  lienzo.height = lado + (rotulo ? ALTO_ROTULO : 0);

  const contexto = lienzo.getContext("2d");
  contexto.fillStyle = "#fff";
  contexto.fillRect(0, 0, lienzo.width, lienzo.height);
  contexto.fillStyle = "#000";
  dibujarCeldas(contexto, qr);
  if (rotulo) dibujarRotulo(contexto, rotulo, lado);
}

export function descargarQR(lienzo, nombre) {
  lienzo.toBlob(imagen => {
    const direccion = URL.createObjectURL(imagen);
    const enlace = document.createElement("a");
    enlace.href = direccion;
    enlace.download = `qr_reyes_${aNombreDeArchivo(nombre)}.png`;
    document.body.append(enlace);
    enlace.click();
    enlace.remove();
    /* Se libera más tarde: algunos navegadores leen la imagen después del clic. */
    setTimeout(() => URL.revokeObjectURL(direccion), 60000);
  }, "image/png");
}

/* La hoja @media print de css/generador.css deja en el papel únicamente el QR. */
export function imprimirQR() {
  window.print();
}

function crearQR(texto) {
  const generar = globalThis.qrcode;
  if (!generar) throw new Error("No se pudo cargar la librería de QR. Recarga la página e inténtalo de nuevo.");
  const qr = generar(0, CORRECCION_ERRORES);
  qr.addData(texto);
  qr.make();
  return qr;
}

function dibujarCeldas(contexto, qr) {
  const celdas = qr.getModuleCount();
  for (let fila = 0; fila < celdas; fila++) {
    for (let columna = 0; columna < celdas; columna++) {
      if (!qr.isDark(fila, columna)) continue;
      contexto.fillRect((columna + CELDAS_MARGEN) * LADO_CELDA, (fila + CELDAS_MARGEN) * LADO_CELDA, LADO_CELDA, LADO_CELDA);
    }
  }
}

function dibujarRotulo(contexto, rotulo, lado) {
  const fuente = cuerpo => `700 ${cuerpo}px system-ui,sans-serif`;
  let cuerpo = FUENTE_ROTULO.maxima;
  contexto.textAlign = "center";
  contexto.textBaseline = "middle";
  contexto.font = fuente(cuerpo);
  while (contexto.measureText(rotulo).width > lado - 40 && cuerpo > FUENTE_ROTULO.minima) {
    cuerpo -= FUENTE_ROTULO.paso;
    contexto.font = fuente(cuerpo);
  }
  contexto.fillText(rotulo, lado / 2, lado + ALTO_ROTULO / 2 - 6);
}

function aNombreDeArchivo(nombre) {
  const seguro = nombre
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w-]+/g, "_")
    .toLowerCase();
  return seguro || "reyes";
}
