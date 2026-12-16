## Despliegue en GitHub Pages

1. Crea un repositorio y sube `index.html` y la carpeta `img/`.
2. Ve a **Settings → Pages**.
3. En *Source*, elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`.
4. Espera un minuto. La URL será `https://joserra39.github.io/juego_reyes_magos/`.

## Personalización

Todo se edita en el objeto `CONFIG` al principio del `<script>` de `index.html`.

| Campo | Qué cambia |
|---|---|
| `nombre` | Nombre de la niña, usado en los textos |
| `peluche` | Peluche mencionado en la pista de la cama |
| `palabraSecreta` | Palabra final (por defecto `REYES`) |
| `segundosPistaExtra` | Segundos hasta que aparece la pista extra |
| `lugarFinal` | Dónde están los regalos |
| `pistas[]` | Texto, pista extra, opciones, respuesta correcta y letra de cada paso |

### Adaptar un escondite

En cada elemento de `pistas`:

- `texto` y `extra`: la pista y su ayuda.
- `opciones`: los 4 lugares que se muestran, cada uno con `id`, `label`, `emoji`, `img` y `alt`.
- `correcta`: el `id` de la opción acertada.
- `letra`: la letra del sobre (solo informativa, no se muestra).

Si cambias el número de letras, ajusta `palabraSecreta` y el número de pistas para que coincidan.

## Imágenes

Se generaron con IA a partir de ilustraciones de referencia, con formato cuadrado 1:1 y sin texto. Cada `<img>` lleva un `alt` descriptivo. Si falta alguna imagen, la web sigue funcionando con los emojis de los botones.

## Preparar el QR

1. Genera un QR con la URL de GitHub Pages en cualquier generador gratuito.
2. Imprímelo en tamaño mínimo de 3×3 cm, con buen contraste y sin plastificado brillante.
3. Pégalo en el fondo de la caja de carbón.
4. **Pruébalo antes** con el móvil que vaya a usar, con datos móviles y con wifi.

## Lista de comprobación antes de Reyes

- [ ] Las 5 pistas coinciden con los escondites reales de casa.
- [ ] Los 5 sobres con letras (R, E, Y, E, S) están escondidos.
- [ ] El tesoro está donde indica `lugarFinal`.
- [ ] La web carga bien en el móvil, con las imágenes y el audio.
- [ ] El QR escanea correctamente.

## Privacidad

La web no recopila datos. El nombre de la niña y sus ilustraciones están en el repositorio, así que, si lo dejas público, cualquiera puede verlos. Valora usar un nombre ficticio, no incluir su cara en las imágenes, o ajustar la visibilidad del repositorio. GitHub Pages en repositorios privados requiere un plan de pago.

## Licencia

Proyecto personal y familiar. Uso libre para adaptarlo a tu propia gymkana.