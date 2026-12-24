/* Orquesta el formulario del generador: leer, validar, cifrar y mostrar el resultado. */
import { PAGINA_RETO, PARAMETRO_DATOS } from "./config.js";
import { cifrar } from "./crypto.js";
import { descargarQR, dibujarQR, imprimirQR } from "./qr.js";
import { aplicarTema } from "./theme.js";
import { validarFormulario } from "./validation.js";

const LONGITUD_URL_LARGA = 300;

const porId = id => document.getElementById(id);
const formulario = porId("formulario");
const casillaRotulo = porId("rotular");
const salidaUrl = porId("url");
const enlaceProbar = porId("probar");
const lienzo = porId("qr");
const textoError = porId("error");
const textoEstado = porId("estado");

/* Último resultado mostrado: { url, nombre } */
let resultado = null;

function leerFormulario() {
  const texto = id => porId(id).value.trim();
  return {
    nombre: texto("nombre"),
    lugar: texto("lugar"),
    peluche: texto("peluche"),
    palabra: texto("palabra").toUpperCase(),
    segundos: normalizarNumero(texto("segundos")),
    mejora: texto("mejora"),
    tema: opcionElegida("tema"),
    imagenes: opcionElegida("imagenes")
  };
}

/* "1e2" o "030" son números válidos para el navegador: se guardan como "100" y "30". */
function normalizarNumero(texto) {
  return texto && String(Number(texto));
}

function opcionElegida(nombre) {
  return formulario.querySelector(`input[name="${nombre}"]:checked`).value;
}

/* La dirección se calcula desde la página actual: sirve en cualquier dominio o subcarpeta. */
async function crearUrl(datos) {
  const url = new URL(PAGINA_RETO, location.href);
  url.search = `?${PARAMETRO_DATOS}=${await cifrar(datos)}`;
  url.hash = "";
  return url.href;
}

function limpiarErrores() {
  textoError.textContent = "";
  formulario.querySelectorAll("[aria-invalid]").forEach(campo => campo.removeAttribute("aria-invalid"));
}

function mostrarErrorDeCampo({ campo, mensaje }) {
  const entrada = porId(campo);
  textoError.textContent = mensaje;
  entrada.setAttribute("aria-invalid", "true");
  entrada.focus();
}

function pintarQR() {
  dibujarQR(lienzo, resultado.url, casillaRotulo.checked ? resultado.nombre : "");
}

function mostrarUrl(url) {
  salidaUrl.value = url;
  enlaceProbar.href = url;
  enlaceProbar.hidden = false;
  porId("copiar").disabled = false;
}

function mostrarQR() {
  pintarQR();
  lienzo.hidden = false;
  porId("qr-vacio").hidden = true;
  porId("descargar").disabled = false;
  porId("imprimir").disabled = false;
}

/* Con una sola columna el resultado queda debajo del formulario, fuera de la vista. */
function mostrarResultadoEnMovil() {
  if (matchMedia("(max-width: 759px)").matches) document.querySelector(".resultado").scrollIntoView();
}

async function generar(evento) {
  evento.preventDefault();
  limpiarErrores();
  const datos = leerFormulario();
  const error = validarFormulario(datos);
  if (error) {
    mostrarErrorDeCampo(error);
    return;
  }

  let url;
  try {
    url = await crearUrl(datos);
  } catch {
    textoError.textContent = "No se pudo cifrar el enlace. Abre el generador desde una dirección HTTPS.";
    return;
  }

  resultado = { url, nombre: datos.nombre };
  mostrarUrl(url);
  try {
    mostrarQR();
    mostrarResultadoEnMovil();
    textoEstado.textContent = url.length > LONGITUD_URL_LARGA
      ? "URL generada (es larga: el QR será denso, pruébalo bien al escanear)."
      : "✅ URL y QR generados.";
  } catch (fallo) {
    textoError.textContent = fallo.message;
  }
}

async function copiarUrl() {
  try {
    await navigator.clipboard.writeText(salidaUrl.value);
    textoEstado.textContent = "📋 URL copiada al portapapeles.";
  } catch {
    salidaUrl.select();
    textoEstado.textContent = "No se pudo copiar sola. La URL está seleccionada: cópiala a mano.";
  }
}

formulario.addEventListener("submit", generar);
formulario.querySelectorAll('input[name="tema"]').forEach(opcion => {
  opcion.addEventListener("change", () => aplicarTema(opcionElegida("tema")));
});
casillaRotulo.addEventListener("change", () => {
  if (!lienzo.hidden) pintarQR();
});
porId("copiar").addEventListener("click", copiarUrl);
porId("descargar").addEventListener("click", () => descargarQR(lienzo, resultado.nombre));
porId("imprimir").addEventListener("click", imprimirQR);

aplicarTema(opcionElegida("tema"));
