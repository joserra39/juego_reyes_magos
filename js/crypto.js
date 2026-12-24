/* Cifrado y descifrado AES-GCM de los datos de la misión.

   AVISO: la clave está en el código del cliente y cualquiera puede leerla. Esto es
   OFUSCACIÓN (evita que el niño lea el enlace a simple vista), NO seguridad real.
   No guardes aquí datos sensibles.

   Formato del parámetro "d" (no cambiar: rompería los QR ya repartidos):
   base64url( IV de 8 bytes + texto cifrado + etiqueta de 64 bits )
   Texto: 1.er carácter = cifra hexadecimal con el código del tema más 2 si las imágenes son
   de niño (rosa y azul conservan los valores 0-3 de los primeros enlaces); después, los campos
   nombre, lugar, peluche, palabra, segundos y mejora separados por saltos de línea. */

const CLAVE = "reyes-magos-2027";
const BYTES_IV = 8;
const BITS_ETIQUETA = 64;
const CODIGO_TEMA = { rosa: 0, azul: 1, verde: 4, amarillo: 5, arcoiris: 8 };
const BANDERA_NINO = 2;

export function hayCifradoDisponible() {
  return Boolean(globalThis.crypto?.subtle);
}

export async function cifrar(datos) {
  const clave = await importarClave("encrypt");
  const iv = crypto.getRandomValues(new Uint8Array(BYTES_IV));
  const texto = new TextEncoder().encode(serializar(datos));
  const cifrado = new Uint8Array(await crypto.subtle.encrypt(algoritmo(iv), clave, texto));
  const todo = new Uint8Array(BYTES_IV + cifrado.length);
  todo.set(iv);
  todo.set(cifrado, BYTES_IV);
  return aBase64Url(todo);
}

/* Lanza un error si el parámetro está cortado, manipulado o tiene otro formato. */
export async function descifrar(parametro) {
  const bytes = desdeBase64Url(parametro);
  const clave = await importarClave("decrypt");
  const texto = await crypto.subtle.decrypt(algoritmo(bytes.slice(0, BYTES_IV)), clave, bytes.slice(BYTES_IV));
  return deserializar(new TextDecoder().decode(texto));
}

function algoritmo(iv) {
  return { name: "AES-GCM", iv, tagLength: BITS_ETIQUETA };
}

async function importarClave(uso) {
  const resumen = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(CLAVE));
  return crypto.subtle.importKey("raw", resumen, "AES-GCM", false, [uso]);
}

function serializar({ nombre, lugar, peluche, palabra, segundos, mejora, tema, imagenes }) {
  const banderas = CODIGO_TEMA[tema] + (imagenes === "nino" ? BANDERA_NINO : 0);
  const campos = [nombre, lugar, peluche, palabra, segundos, mejora].map(campo => campo || "");
  while (campos.length && campos[campos.length - 1] === "") campos.pop();
  return banderas.toString(16) + campos.join("\n");
}

function deserializar(texto) {
  const banderas = parseInt(texto[0], 16);
  const tema = Object.keys(CODIGO_TEMA).find(nombre => CODIGO_TEMA[nombre] === (banderas & ~BANDERA_NINO));
  const campos = texto.slice(1).split("\n");
  if (Number.isNaN(banderas) || !tema || campos.length < 2) throw new Error("Formato de datos no válido");
  const [nombre, lugar, peluche, palabra, segundos, mejora] = campos;
  return {
    nombre,
    lugar,
    peluche,
    palabra,
    segundos,
    mejora,
    tema,
    imagenes: banderas & BANDERA_NINO ? "nino" : "nina"
  };
}

function aBase64Url(bytes) {
  const binario = Array.from(bytes, byte => String.fromCharCode(byte)).join("");
  return btoa(binario).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function desdeBase64Url(texto) {
  const binario = atob(texto.replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(binario, caracter => caracter.charCodeAt(0));
}
