# 👑 La Misión de los Reyes Magos

Una pequeña gymkana digital para el día de Reyes. Los Reyes dejan **carbón dulce** y, en el fondo de la caja, un **código QR**. Al escanearlo con el móvil, el niño o la niña abre una web con una misión: resolver pistas rimadas, encontrar tarjetas con letras escondidas por la casa, formar la palabra secreta y descubrir **dónde están los regalos**.

- 🎒 Pensado para niños de unos **5 a 8 años**, acompañados por un adulto.
- 🔒 **No recoge datos**: sin cuentas, sin anuncios, sin cookies de seguimiento.
- 💸 **100 % gratuito**: funciona con GitHub Pages.
- 🎨 Tema **rosa**, **azul**, **verde**, **amarillo** o **arcoíris**.

| Pantalla de bienvenida (tema rosa) | Una pista (tema rosa) | Una pista (tema azul) |
|---|---|---|
| ![Pantalla de bienvenida con tema rosa](docs/juego-1-bienvenida-nina.png) | ![Pantalla de pista con cuatro opciones, tema rosa](docs/juego-2-pista-nina.png) | ![Pantalla de pista con cuatro opciones, tema azul](docs/juego-5-pista-nino.png) |

> Las capturas se han hecho sin las ilustraciones finales, por eso los botones muestran solo emojis. Con las imágenes de las carpetas `img/nina/` o `img/nino/` cada botón se ve con su dibujo.

---

## Índice

1. [Cómo funciona](#cómo-funciona)
2. [Guía rápida para madres y padres](#guía-rápida-para-madres-y-padres)
3. [El generador de enlace y QR](#el-generador-de-enlace-y-qr)
4. [El enlace y el código personal secreto](#el-enlace-y-el-código-personal-secreto)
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
    E --> F[✉️ Busca la tarjeta con la letra]
    F -->|Quedan pistas| D
    F -->|Son 5 letras| G[🔐 Forma la palabra secreta]
    G --> H[🏆 Descubre dónde están los regalos]
```

1. **El QR.** Un adulto lo imprime y lo esconde en el fondo de la caja de carbón.
2. **Las pistas.** La web muestra una pista rimada y cuatro dibujos de lugares de la casa. El niño toca el que cree correcto. Si falla, el botón tiembla y puede intentarlo otra vez. No hay penalización.
3. **Las tarjetas.** Al acertar, la web le dice que vaya a ese lugar. Allí habrá una tarjeta con una letra, que los padres han escondido antes. **Las letras no están en la web**, solo en las tarjetas físicas.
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

1. **Decide los 5 escondites.** Las pistas del juego son fijas (ver [Las 5 pistas](#las-5-pistas)), así que esconde una tarjeta en cada lugar: nevera, cama, baño, zapatos y árbol de Navidad.
2. **Escribe una letra en cada tarjeta.** Para `REYES`: R, E, Y, E, S. Puedes usar cualquier otra palabra de 5 letras.
3. **Esconde las tarjetas** en los cinco lugares, uno por lugar.
4. **Elige dónde estará el tesoro.** Por ejemplo, «en el armario del pasillo».
5. **Abre el generador** y rellena el formulario (siguiente sección).
6. **Descarga o imprime el QR** y pégalo en la caja de carbón.
7. **Pruébalo** con tu móvil antes de Reyes.

---

## El generador de enlace y QR

La página **`generador.html`** crea la URL personalizada y su código QR sin tocar código.

🔗 **Abrir el generador:** <https://yincana.daliax.es/generador.html>

![Formulario del generador vacío](docs/generador-vacio.png)

### Paso a paso

1. Escribe el **nombre** del niño o la niña.
2. Elige las **ilustraciones**: **Niña** (carpeta `img/nina/`) o **Niño** (carpeta `img/nino/`).
3. Elige el **tema de colores**: **rosa**, **azul**, **verde**, **amarillo** o **arcoíris**. Es solo cuestión de gustos, sin relación con ser niño o niña. Pulsa «Probar enlace» para ver el resultado en el juego.
4. Indica **dónde está el tesoro**, completando la frase «¡El tesoro está …!».
5. Si quieres, añade el **peluche**, una **palabra secreta de 5 letras**, los **segundos** hasta la pista extra y un **código personal secreto** para usar imágenes propias de ese niño o niña.
6. Pulsa **✨ Generar URL y QR**.
7. **Copia la URL** o **descarga el PNG** del QR. También puedes imprimirlo directamente.

| Tema rosa, con el resultado | Mismo formulario con tema azul |
|---|---|
| ![Generador con tema rosa, URL y QR](docs/generador-resultado-nina.png) | ![Generador con tema azul, URL y QR](docs/generador-tema-nino.png) |

### Qué datos son obligatorios

| Campo | ¿Obligatorio? | Qué hace |
|---|---|---|
| Nombre | ✅ Sí | Aparece en los mensajes del juego |
| Ilustraciones | ✅ Sí | Niña (`img/nina/`) o Niño (`img/nino/`) |
| Tema de colores | ✅ Sí | Rosa, azul, verde, amarillo o arcoíris |
| Dónde está el tesoro | ✅ Sí | Texto de la pantalla final |
| Peluche | No | Se menciona en la pista de la cama |
| Palabra secreta | No | **Exactamente 5 letras**. Por defecto, `REYES` |
| Segundos hasta la pista extra | No | De 5 a 300. Por defecto, 30 |
| Código personal secreto | No | **Exactamente 20 letras y números**. Activa las imágenes de `img/<código>/` |

El generador toma la dirección del juego de la suya propia: busca `reto.html` en la misma carpeta desde la que lo abres. Para crear los QR definitivos, ábrelo desde la web publicada y no desde tu ordenador.

> **Fija la dirección definitiva antes de imprimir.** Si cambias el dominio o el nombre del repositorio, los QR ya impresos seguirán apuntando a la dirección antigua.

---

## El enlace y el código personal secreto

El generador no crea una dirección con varios parámetros. Reúne todos los datos del formulario, los cifra y los guarda en un único parámetro, `d`:

```
https://yincana.daliax.es/reto.html?d=kPZ7iBKkA-ztqt63bUl-M7cnkQuWiZIKQ2K7xP
```

Así el enlace es más corto y no se lee a simple vista. Además, el juego solo funciona con enlaces creados en el generador: si abres `reto.html` sin `d`, o con un valor que no se puede descifrar, aparece un aviso y un botón **Crear mi enlace** que lleva al generador.

| Dato | Valores | Si falta |
|---|---|---|
| Nombre | Hasta 40 caracteres | Obligatorio |
| Tema | `rosa`, `azul`, `verde`, `amarillo` o `arcoiris` | `rosa` |
| Ilustraciones | `nina` o `nino` | `nina` |
| Dónde está el tesoro | Hasta 80 caracteres | Obligatorio |
| Peluche | Hasta 40 caracteres | «tu peluche» |
| Palabra secreta | Exactamente 5 letras | `REYES` |
| Segundos hasta la pista extra | De 5 a 300 | 30 |
| Código personal secreto | 20 letras y números | Se usan las imágenes generales |

> Una palabra con otra longitud que no sea 5 se ignora y el juego usa `REYES`.

### Código personal secreto

Sirve para que un niño o una niña concretos vean sus propias ilustraciones. Funciona así:

1. Inventa un código de 20 letras y números, por ejemplo uno generado por un gestor de contraseñas.
2. Crea la carpeta `img/<código>/` y sube dentro las imágenes de esa persona, con los mismos nombres que las generales.
3. Escribe el código en el generador. Viaja cifrado dentro del enlace.

El juego busca cada imagen en este orden y usa la primera que encuentra:

1. `img/<código>/`
2. `img/nina/` o `img/nino/`, según las ilustraciones elegidas
3. `img/nina/`

Así solo tienes que subir las imágenes que quieras personalizar. Sin código, usa directamente `img/nina/` o `img/nino/`.

> **Importante:** el código no es una contraseña. Si el repositorio es público, quien conozca el código puede abrir esas imágenes, y las herramientas del navegador muestran los datos del enlace. Que sea largo y no se publique es lo único que lo protege. No lo pegues en sitios públicos.

### Enlaces anteriores

Los QR que apuntan a `index.html?d=...` siguen funcionando: la página de inicio los lleva a `reto.html` con los mismos datos.

Los enlaces y QR creados con versiones anteriores del generador (con `?nombre=...`) o con otro formato de `d` ya no funcionan. Hay que crearlos de nuevo.

> El QR de ejemplo y las capturas de la carpeta `docs/` pertenecen a la versión anterior. Vuelve a generarlos si quieres que reflejen el generador actual, que ahora incluye el campo del código personal secreto.

---

## Las 5 pistas

Son las mismas para todos los niños. Esconde **una tarjeta con una letra en cada lugar**.

| # | Pista (resumen) | Lugar correcto | Tarjeta escondida en… |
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

- [ ] Los 5 tarjetas con letras están escondidas en sus lugares.
- [ ] El tesoro está donde indica el campo «Dónde está el tesoro».
- [ ] He escaneado el QR con un móvil y la web carga con el nombre correcto.
- [ ] El tema de colores es el correcto.
- [ ] Se oye bien el botón 🔊 con el volumen del móvil.
- [ ] He recorrido las 5 pistas yo mismo, para comprobar el orden.
- [ ] El QR está pegado en el fondo de la caja.

---

## Problemas frecuentes

| Problema | Solución |
|---|---|
| El QR no se escanea | Aumenta el tamaño, evita brillos y comprueba que el papel no está arrugado |
| Aparece «Para jugar necesitas un enlace personalizado» | Se ha abierto `reto.html` sin el parámetro `d`. Pulsa «Crear mi enlace» y genera el QR |
| Aparece «Este enlace no es válido» | El enlace está incompleto, cortado o es de una versión anterior. Genera otro QR |
| Sale el tema equivocado | Revisa el tema en el generador y crea el QR de nuevo |
| La palabra final es siempre `REYES` | La palabra no tenía exactamente 5 letras |
| Hay que empezar de nuevo | Recarga la página, pulsa el botón **↺** de la esquina superior derecha, o «Jugar de nuevo» en la pantalla final |
| El botón 🔊 no suena | Revisa el volumen y el modo silencio. La voz depende del móvil |
| No se ven los dibujos | Falta la imagen o el nombre no coincide. Deben ser `.webp` y estar en `img/nina/`, `img/nino/` o `img/<código>/`. Distingue mayúsculas |
| Con código personal salen las imágenes generales | La carpeta `img/<código>/` no existe, el nombre no coincide exactamente con el código o falta ese archivo |
| El generador dice que el código no es válido | Debe tener exactamente 20 letras y números, sin espacios ni símbolos |
| El generador no crea el enlace | El cifrado necesita HTTPS o `localhost`. Ábrelo desde GitHub Pages |
| El generador no dibuja el QR | No se ha cargado `vendor/qrcode.js`. Recarga la página |

---

## Privacidad

- La web **no recoge ni envía datos**. No hay servidor, cuentas ni analítica.
- Los datos del niño o la niña (nombre, lugar del tesoro, código personal) viajan **cifrados** dentro del enlace y del QR. No están escritos en el código del repositorio.
- El cifrado dificulta leer o editar el enlace, pero no es seguridad fuerte: la clave está en el código público. Un usuario con conocimientos técnicos podría descifrarlo.
- No se guarda ningún progreso: al recargar, la misión empieza de nuevo.
- El generador y el reto llevan `noindex`, para que los buscadores no los indexen.
- La voz (🔊) la genera el propio dispositivo.
- Las fuentes y la librería del QR están en el propio repositorio: la web no carga nada de otros servidores.

> Este repositorio es **público**. Antes de publicar, comprueba que no contiene el nombre real ni fotos de un menor. Las ilustraciones deberían ser genéricas o no mostrar su cara.

---

## Para quien quiera modificar el código

No hace falta para usar el juego. Es solo para ajustar pistas, textos o imágenes.

### Estructura

```
.
├── index.html           # Inicio (y redirección de los QR antiguos)
├── generador.html       # Formulario que crea la URL cifrada y el QR
├── instrucciones.html   # Guía paso a paso
├── reto.html            # El juego y las plantillas de sus pantallas
├── 404.html
├── css/                 # base.css (compartida), sitio.css (web), temas.css (colores del reto) y una hoja por página
├── js/
│   ├── config.js        # URL de donación y nombre de la página del juego
│   ├── crypto.js        # Cifrado y descifrado, compartido por generador y reto
│   ├── validation.js    # Reglas de los datos
│   ├── generador.js, qr.js, theme.js
│   ├── contexto-seguro.js, donacion.js, redireccion.js, 404.js
│   ├── reto.js          # Descifra el enlace y arranca el juego
│   └── reto/            # Módulos del juego (contenido, mapa, pantallas, voz, confeti…)
├── fonts/               # Baloo 2 y Nunito (licencia OFL)
├── vendor/qrcode.js     # qrcode-generator 1.4.4 (licencia MIT)
├── docs/                # Capturas de este README
└── img/
    ├── nina/            # Ilustraciones por defecto (niña)
    ├── nino/            # Ilustraciones versión niño
    └── <código>/        # Una carpeta por código personal secreto (20 caracteres)
```

### Probar en local

Los módulos de JavaScript y el cifrado no funcionan con `file://`. Desde la carpeta del proyecto:

```
python -m http.server 8000
```

Y abre <http://localhost:8000/>.

Cada carpeta de imágenes contiene los mismos archivos, todos en formato **WebP**:

```
bienvenida.webp   nevera.webp   cama.webp     bano.webp    zapatos.webp
arbol.webp        sofa.webp     cocina.webp   final.webp
```

`img/nina/` es la carpeta de respaldo final, así que debe tener todas las imágenes. En `img/nino/` y en las carpetas por código solo hacen falta las que quieras cambiar.

### Formato de las imágenes

- **Formato:** WebP con calidad 80. Lo muestran los móviles desde 2020 y pesa mucho menos que el PNG.
- **Tamaño:** 400 × 400 px para los cuadros de los lugares. Para `bienvenida.webp` y `final.webp`, que ocupan todo el ancho, 800 × 800 px.
- **Conversión de ejemplo:** `cwebp -q 80 -m 6 entrada.png -o salida.webp`

### Claves y direcciones

- **Clave de cifrado:** la constante `CLAVE` está en `js/crypto.js`. Si la cambias, los enlaces ya repartidos dejan de funcionar.
- **Dirección del juego:** el generador la calcula con la ubicación de `reto.html` junto a él. No hay ninguna dirección fija en el código.

### Cambiar una pista

En `js/reto/contenido.js`, dentro de `CONTENIDO.pistas`, cada pista tiene:

- `titulo`, `texto` y `extra`: el texto y su ayuda.
- `correcta`: el lugar acertado (`nevera`, `cama`, `bano`, `zapatos`, `sofa`, `cocina` o `arbol`).
- `opciones`: los 4 lugares que se muestran.

Los lugares disponibles están en el objeto `LUGARES` del mismo archivo, con su nombre, emoji y descripción de imagen. Para añadir un lugar nuevo, define su entrada y sube `NOMBRE.webp` a `img/nina/` (y a las otras carpetas si quieres versión propia).

### Cambiar los textos de bienvenida o final

En `js/reto/contenido.js`, edita `CONTENIDO.bienvenida.texto` y `CONTENIDO.final.texto`. Puedes usar `{nombre}`, `{peluche}` y `{lugar}`, que se sustituyen por los datos del enlace.

El botón «¿Lo habéis pasado bien? ¡Ayúdanos!» de la pantalla final abre otra con la invitación a donar. Su texto está en `reto.html`, en `plantilla-apoyo`, y la dirección, en `js/config.js`.

### Publicar los cambios

Cada commit en la rama `main` se publica solo en GitHub Pages en uno o dos minutos. Puedes seguirlo en la pestaña **Actions**.

### Generar las ilustraciones

Las imágenes son cuadradas (1:1), **sin texto**, y cada `<img>` lleva un `alt` descriptivo que sirve de guía para generar o sustituir la ilustración.

---

## Licencia

Proyecto personal y familiar. Uso libre para adaptarlo a tu propia gymkana navideña. 🎄
