# 👑 La Misión de los Reyes Magos

Una pequeña gymkana digital para el día de Reyes. Los Reyes dejan **carbón dulce** y, en el fondo de la caja, un **código QR**. Al escanearlo con el móvil, el niño o la niña abre una web con una misión: resolver pistas rimadas, encontrar sobres con letras escondidos por la casa, formar la palabra secreta y descubrir **dónde están los regalos**.

- 🎒 Pensado para niños de unos **5 a 8 años**, acompañados por un adulto.
- 🔒 **No recoge datos**: sin cuentas, sin anuncios, sin cookies de seguimiento.
- 💸 **100 % gratuito**: funciona con GitHub Pages.
- 🎨 Tema **rosa** o **azul** según elijas.

| Pantalla de bienvenida (tema rosa) | Una pista (tema rosa) | Una pista (tema azul) |
|---|---|---|
| ![Pantalla de bienvenida con tema rosa](docs/juego-1-bienvenida-nina.png) | ![Pantalla de pista con cuatro opciones, tema rosa](docs/juego-2-pista-nina.png) | ![Pantalla de pista con cuatro opciones, tema azul](docs/juego-5-pista-nino.png) |

> Las capturas se han hecho sin las ilustraciones finales, por eso los botones muestran solo emojis. Con las imágenes de la carpeta `img/` cada botón se ve con su dibujo.

---

## Índice

1. [Cómo funciona](#cómo-funciona)
2. [Guía rápida para madres y padres](#guía-rápida-para-madres-y-padres)
3. [El generador de enlace y QR](#el-generador-de-enlace-y-qr)
4. [Parámetros y ejemplos](#parámetros-y-ejemplos)
5. [Las 5 pistas](#las-5-pistas)
6. [Imprimir y pegar el QR](#imprimir-y-pegar-el-qr)
7. [Lista de comprobación](#lista-de-comprobación-antes-de-reyes)
8. [Problemas frecuentes](#problemas-frecuentes)
9. [Privacidad](#privacidad)
10. [Para quien quiera modificar el código](#para-quien-quiera-modificar-el-código)

---

## Cómo funciona

```mermaid
flowchart LR
    A[🎁 Caja de carbón dulce] --> B[📱 Escanea el QR]
    B --> C[👑 Web de la misión]
    C --> D[🧩 Lee una pista]
    D --> E[👆 Elige el lugar correcto]
    E --> F[✉️ Busca el sobre con la letra]
    F -->|Quedan pistas| D
    F -->|Son 5 letras| G[🔐 Forma la palabra secreta]
    G --> H[🏆 Descubre dónde están los regalos]
```

1. **El QR.** Un adulto lo imprime y lo esconde en el fondo de la caja de carbón.
2. **Las pistas.** La web muestra una pista rimada y cuatro dibujos de lugares de la casa. El niño toca el que cree correcto. Si falla, el botón tiembla y puede intentarlo otra vez. No hay penalización.
3. **Los sobres.** Al acertar, la web le dice que vaya a ese lugar. Allí habrá un sobre con una letra, que los padres han escondido antes. **Las letras no están en la web**, solo en los sobres físicos.
4. **La palabra secreta.** Con las 5 letras, toca los botones en orden para formar la palabra (por defecto, **REYES**).
5. **El tesoro.** La pantalla final, con confeti, revela el sitio donde están los regalos.

| Acierto | Palabra secreta |
|---|---|
| ![Pantalla tras acertar una pista](docs/juego-3-acierto.png) | ![Pantalla para ordenar las letras de la palabra secreta](docs/juego-4-palabra-secreta.png) |

### Ayudas para los más pequeños

- **🔊 Escúchalo**: lee la pista en voz alta con la voz del móvil.
- **💡 Necesito ayuda**: muestra una pista extra. Aparece sola a los 30 segundos.
- **Sin escribir**: todo se resuelve tocando botones, sin faltas de ortografía.
- **Sin progreso guardado**: si se recarga o se vuelve a abrir la página, la misión **empieza desde el principio**.
- **↺ Reiniciar**: el botón redondo de la esquina superior derecha (aparece desde la primera pista) vuelve al inicio y borra el progreso. Pide confirmación antes, para evitar toques accidentales.

---

## Guía rápida para madres y padres

> No hace falta saber programar. Solo necesitas un móvil o un ordenador y unos 15 minutos.

1. **Decide los 5 escondites.** Las pistas del juego son fijas (ver [Las 5 pistas](#las-5-pistas)), así que esconde un sobre en cada lugar: nevera, cama, baño, zapatos y árbol de Navidad.
2. **Escribe una letra en cada sobre.** Para `REYES`: R, E, Y, E, S. Puedes usar cualquier otra palabra de 5 letras.
3. **Esconde los sobres** en los cinco lugares, uno por lugar.
4. **Elige dónde estará el tesoro.** Por ejemplo, «en el armario del pasillo».
5. **Abre el generador** y rellena el formulario (siguiente sección).
6. **Descarga o imprime el QR** y pégalo en la caja de carbón.
7. **Pruébalo** con tu móvil antes de Reyes.

---

## El generador de enlace y QR

La página **`generador.html`** crea la URL personalizada y su código QR sin tocar código.

🔗 **Abrir el generador:** <https://joserra39.github.io/juego_reyes_magos/generador.html>

![Formulario del generador vacío](docs/generador-vacio.png)

### Paso a paso

1. Escribe el **nombre** del niño o la niña.
2. Elige las **ilustraciones**: **Niña** (carpeta `img/`) o **Niño** (carpeta `img-nino/`).
3. Elige el **tema de colores**: **rosa** o **azul**. Es solo cuestión de gustos, sin relación con ser niño o niña. El fondo de la página cambia al instante para que veas el resultado.
4. Indica **dónde está el tesoro**, completando la frase «¡El tesoro está …!».
5. Si quieres, añade el **peluche**, una **palabra secreta de 5 letras** y los **segundos** hasta la pista extra.
6. Pulsa **✨ Generar URL y QR**.
7. **Copia la URL** o **descarga el PNG** del QR. También puedes imprimirlo directamente.

| Tema rosa, con el resultado | Mismo formulario con tema azul |
|---|---|
| ![Generador con tema rosa, URL y QR](docs/generador-resultado-nina.png) | ![Generador con tema azul, URL y QR](docs/generador-tema-nino.png) |

### Qué datos son obligatorios

| Campo | ¿Obligatorio? | Qué hace |
|---|---|---|
| Nombre | ✅ Sí | Aparece en los mensajes del juego |
| Ilustraciones | ✅ Sí | Niña (`img/`) o Niño (`img-nino/`) |
| Tema de colores | ✅ Sí | Rosa o azul, el que más le guste |
| Dónde está el tesoro | ✅ Sí | Texto de la pantalla final |
| Peluche | No | Se menciona en la pista de la cama |
| Palabra secreta | No | **Exactamente 5 letras**. Por defecto, `REYES` |
| Segundos hasta la pista extra | No | De 5 a 300. Por defecto, 30 |

---

## Parámetros y ejemplos

El generador solo construye una dirección web con parámetros. También puedes escribirla a mano:

```
https://joserra39.github.io/juego_reyes_magos/index.html?nombre=María&tema=rosa&lugar=en%20el%20brasero
```

| Parámetro | Valores | Si falta |
|---|---|---|
| `nombre` | Hasta 40 caracteres | «valiente» |
| `tema` | `rosa` o `azul` | `rosa` |
| `imagenes` | `nina` (carpeta `img/`) o `nino` (carpeta `img-nino/`) | `nina` |
| `lugar` | Hasta 80 caracteres | «donde los Reyes lo han escondido» |
| `peluche` | Hasta 40 caracteres | «tu peluche» |
| `palabra` | Exactamente 5 letras | `REYES` |
| `segundos` | De 5 a 300 | 30 |

Los espacios se escriben como `%20`. El generador lo hace automáticamente.

### Ejemplos listos para copiar

**Tema rosa, con todo personalizado**

```
https://joserra39.github.io/juego_reyes_magos/index.html?nombre=Mar%C3%ADa&tema=rosa&peluche=Stitch&lugar=en%20el%20brasero
```

**Tema azul**

```
https://joserra39.github.io/juego_reyes_magos/index.html?nombre=Jos%C3%A9&tema=azul&imagenes=nino&peluche=Spiderman&lugar=en%20el%20armario%20del%20pasillo
```

**Con palabra propia y más tiempo hasta la pista extra**

```
https://joserra39.github.io/juego_reyes_magos/index.html?nombre=Ana&tema=rosa&lugar=junto%20al%20Bel%C3%A9n&palabra=MAGIA&segundos=60
```

> Una palabra con otra longitud que no sea 5 se ignora y el juego usa `REYES`.

### Ejemplo de QR

Este QR abre el primer ejemplo, el de María:

<img src="docs/qr-ejemplo.png" alt="Código QR de ejemplo que abre la misión para María" width="220">

---

## Las 5 pistas

Son las mismas para todos los niños. Esconde **un sobre con una letra en cada lugar**.

| # | Pista (resumen) | Lugar correcto | Sobre escondido en… |
|---|---|---|---|
| 1 | «Soy un armario que siempre tiene frío…» | 🧊 Nevera | La nevera |
| 2 | «Por la noche vas a mí y con tu peluche duermes feliz…» | 🛏️ Cama | Bajo la almohada |
| 3 | «Con agua y jabón me usas…» | 🛁 Baño | Cerca del cepillo de dientes |
| 4 | «Siempre en pareja, junto a la puerta…» | 👟 Zapatos | Junto a los zapatos |
| 5 | «Soy verde y brillante, con luces y bolas…» | 🎄 Árbol | Bajo el árbol de Navidad |

Los cuatro botones de cada pista combinan estos lugares y también el sofá y la cocina como opciones incorrectas.

Si tu casa no tiene alguno de estos sitios, lee la sección [Para quien quiera modificar el código](#para-quien-quiera-modificar-el-código).

---

## Imprimir y pegar el QR

- **Tamaño:** mínimo de **3 × 3 cm**. El botón «Imprimir» del generador lo deja a 6 cm.
- **Contraste:** negro sobre blanco, sin colores ni fondos con dibujos.
- **Papel:** mate. Evita el plastificado brillante, que da reflejos.
- **Posición:** pégalo en el **fondo de la caja**, bajo el carbón.
- **Varios niños:** marca la casilla «Mostrar el nombre bajo el QR» para no mezclar los códigos.
- **Prueba:** escanéalo con el móvil que vaya a usar, con wifi y con datos móviles.

---

## Lista de comprobación antes de Reyes

- [ ] Los 5 sobres con letras están escondidos en sus lugares.
- [ ] El tesoro está donde indica el campo «Dónde está el tesoro».
- [ ] He escaneado el QR con un móvil y la web carga con el nombre correcto.
- [ ] El tema de colores es el correcto (rosa o azul).
- [ ] Se oye bien el botón 🔊 con el volumen del móvil.
- [ ] He recorrido las 5 pistas yo mismo, para comprobar el orden.
- [ ] El QR está pegado en el fondo de la caja.

---

## Problemas frecuentes

| Problema | Solución |
|---|---|
| El QR no se escanea | Aumenta el tamaño, evita brillos y comprueba que el papel no está arrugado |
| La web sale sin nombre | La URL no lleva `nombre=`. Genera otro QR con el generador |
| Sale el tema equivocado | Falta `tema=azul` en la URL. Es rosa por defecto |
| La palabra final es siempre `REYES` | La palabra de la URL no tenía exactamente 5 letras |
| Hay que empezar de nuevo | Recarga la página, pulsa el botón **↺** de la esquina superior derecha, o «Jugar de nuevo» en la pantalla final |
| El botón 🔊 no suena | Revisa el volumen y el modo silencio. La voz depende del móvil |
| No se ven los dibujos | Falta la imagen en `img/` o el nombre no coincide (distingue mayúsculas) |
| El generador no dibuja el QR | Necesita conexión para cargar la librería de QR. Comprueba tu internet |

---

## Privacidad

- La web **no recoge ni envía datos**. No hay servidor, cuentas ni analítica.
- El **nombre del niño** solo viaja dentro del enlace y del QR. No está escrito en el código del repositorio.
- No se guarda ningún progreso: al recargar, la misión empieza de nuevo.
- Las páginas llevan `noindex`, para que los buscadores no las indexen.
- La voz (🔊) la genera el propio dispositivo.
- El generador carga la librería `qrcode-generator` desde `unpkg.com`. No se envían datos del formulario.

> Este repositorio es **público**. Antes de publicar, comprueba que no contiene el nombre real ni fotos de un menor. Las ilustraciones deberían ser genéricas o no mostrar su cara.

---

## Para quien quiera modificar el código

No hace falta para usar el juego. Es solo para ajustar pistas, textos o imágenes.

### Estructura

```
.
├── index.html       # El juego
├── generador.html   # Formulario que crea la URL y el QR
├── README.md
├── docs/            # Capturas de este README
└── img/             # Ilustraciones del juego
    ├── bienvenida.png   ├── nevera.png   ├── cama.png
    ├── bano.png         ├── zapatos.png  ├── arbol.png
    ├── sofa.png         ├── cocina.png   └── final.png
```

Opcional: una carpeta `img-nino/` con las mismas imágenes en versión niño. Se usa cuando eliges «Niño» en las ilustraciones. Si falta alguna, se usa la de `img/`.

### Cambiar una pista

En `index.html`, dentro de `CONTENT.pistas`, cada pista tiene:

- `titulo`, `texto` y `extra`: el texto y su ayuda.
- `correcta`: el lugar acertado (`nevera`, `cama`, `bano`, `zapatos`, `sofa`, `cocina` o `arbol`).
- `opciones`: los 4 lugares que se muestran.

Los lugares disponibles están en el objeto `LUGARES`, con su nombre, emoji y descripción de imagen. Para añadir un lugar nuevo, define su entrada y sube `img/NOMBRE.png`.

### Cambiar los textos de bienvenida o final

Edita `CONTENT.bienvenida.texto` y `CONTENT.final.texto`. Puedes usar `{nombre}`, `{peluche}` y `{lugar}`, que se sustituyen por los valores de la URL.

### Publicar los cambios

Cada commit en la rama `main` se publica solo en GitHub Pages en uno o dos minutos. Puedes seguirlo en la pestaña **Actions**.

### Generar las ilustraciones

Las imágenes son cuadradas (1:1), **sin texto**, y cada `<img>` lleva un `alt` descriptivo que sirve de guía para generar o sustituir la ilustración.

---

## Licencia

Proyecto personal y familiar. Uso libre para adaptarlo a tu propia gymkana navideña. 🎄
