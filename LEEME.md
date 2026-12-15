# Portfolio de Valentina Siri: cómo editarlo

Esta carpeta es tu sitio web completo. Cuando está conectado a GitHub y Netlify, cada cambio que guardes en GitHub se publica solo en tu link en uno o dos minutos.

## Qué hay en la carpeta

| Archivo / carpeta | Qué es | ¿Lo tocás? |
|---|---|---|
| `js/content.js` | **Todo el contenido**: trabajos, proyectos, textos en inglés y español, tu experiencia, estudios y herramientas | **Sí, casi todo se cambia acá** |
| `img/` | Imágenes de la grilla del home (`yafu.jpg`, `v-ai1.jpg`…) y tu foto (`about.jpg`) | Sí, para subir imágenes nuevas |
| `img/p/<proyecto>/` | Imágenes y videos de la página de cada proyecto, una carpeta por proyecto (`img/p/crudda/1.jpg`, `img/p/crudda/3-1.mp4`…) | Sí, para sumar o cambiar archivos de un proyecto |
| `css/styles.css` | Colores, tipografías, tamaños y espacios | Solo para cambios de diseño |
| `js/app.js` | Las animaciones, los filtros y el cambio de idioma | Normalmente no |
| `index.html` | La estructura de la página | Normalmente no |

## Cómo hacer un cambio

**Desde GitHub, sin instalar nada (para cambios chicos):**
1. Entrá a tu repositorio en github.com y abrí `js/content.js`.
2. Tocá el lápiz ✏️ (Edit), hacé el cambio y tocá **Commit changes**.
3. En uno o dos minutos el cambio ya está en tu web.

**Desde VS Code (para cambios más grandes o para subir muchas imágenes):**
abrís la carpeta, editás y subís los archivos con GitHub Desktop o arrastrándolos en github.com (**Add file → Upload files**).

> Escribí siempre entre comillas `"..."` y dejá las comas `,` al final de cada línea como están. Si algo deja de funcionar, en GitHub podés volver a la versión anterior desde la pestaña **History**.

## Cosas comunes

### Cambiar un texto
En `js/content.js`, cada texto aparece en los dos idiomas:
```js
{en:"Graphic Designer", es:"Diseñadora Gráfica"}
```
Cambiá lo que está entre comillas. `en` es inglés y `es` es español.

### Agregar un trabajo a la grilla del home
1. Subí la imagen de portada a `img/` (ejemplo: `img/nuevo.jpg`).
2. En `js/content.js`, dentro de `const WORKS = [`, copiá una línea parecida y cambiala. Ejemplo:
```js
{t:"Nombre del proyecto", s:{en:"Branding / Social Media", es:"Branding / Redes sociales"}, img:"nuevo", d:"gd", f:["branding"], ar:"4/3", url:"#p-nuevo"},
```
- `t`: título que aparece al pasar el mouse.
- `s`: detalle que aparece al pasar el mouse.
- `img`: nombre de la imagen en `img/`, **sin** `.jpg`.
- `d`: `"gd"` para Graphic Design o `"mv"` para Motion & Video Editing.
- `f`: los filtros donde aparece. En Graphic Design: `"branding"`, `"social"`, `"print"`, `"personal"`. En Motion: `"ai"`, `"motion"`, `"social"`.
- `ar`: forma del recuadro en la grilla: `"4/3"`, `"16/10"`, `"1/1"` (cuadrado) o `"4/5"` (más alto, para videos).
- `url`: para un proyecto con página propia, `"#p-"` + el nombre del proyecto.

El orden de las líneas es el orden en que aparecen en la grilla.

### Crear o cambiar la página de un proyecto
1. Subí los archivos a una carpeta `img/p/nuevo/` (ejemplo: `1.jpg`, `2.mp4`, `3-1.jpg`, `3-2.jpg`…).
2. En `js/content.js`, dentro de `const PROJECTS = {`, agregá:
```js
  nuevo: {bg:"light", tint:"#f07c22", items:[
    ["1.jpg", 1920, 1080],
    ["2.mp4", 1280, 720],
    [["3-1.jpg", 1920, 2400], ["3-2.jpg", 1920, 2400]],
  ]},
```
- Cada archivo va con su ancho y alto en píxeles (sirven para que la página no salte mientras carga).
- `["archivo", ancho, alto]` solo: ocupa todo el ancho, debajo del anterior.
- Varios dentro de un mismo `[ ]`: quedan uno al lado del otro, pegados.
- `bg`: `"light"` (fondo casi blanco) o `"dark"` (fondo casi negro).
- `tint`: el color del proyecto. El fondo toma un tono muy suave de ese color y, al bajar, se va acomodando a los colores de lo que está en pantalla.
- Los videos (`.mp4`) se reproducen solos y en loop, sin sonido, mientras están en pantalla. Tienen un botón para activar el sonido, salvo los que se llaman `-anim` (los que eran GIFs). Cada video necesita al lado una imagen `<nombre>-poster.jpg` (el primer cuadro), que se ve mientras carga.
- Para la web, conviene que cada video pese menos de 15 MB (GitHub no acepta archivos de más de 25 MB desde la web).

Además, podés sumar:
- `desc:{en:"...", es:"..."}`: una descripción corta debajo del título (las etiquetas del trabajo quedan arriba).
- `["t", {en:"Social media", es:"Redes sociales"}]` entre dos archivos: una frase corta que separa secciones.
- Filtros (como en Crudda): `filters:[["bars", {en:"Crudda Bars", es:"Crudda Bars"}], ...]` y, dentro de `items`, una línea `["g", "bars"]`. Todo lo que viene después de esa línea pertenece a ese filtro, hasta el próximo `["g", ...]`. Lo que está antes del primero se ve siempre.

El nombre (`nuevo`) tiene que coincidir con el `img` del trabajo y con su `url:"#p-nuevo"`.

### Cambiar la home
Todo está en `js/content.js`, en `HOME`, `SERVICES` y `FEATURED`. Las imágenes de la home van en `img/home/`.
- `HOME.gallery`: las fotos del muro de entrada (`["g05", ancho, alto]`).
- `HOME.hero`: la frase. `[g01]` pone esa foto entre las palabras, `*Valen*` va en itálica y `/` corta la línea.
- `SERVICES`: la lista de servicios. Cada uno lleva a la página de trabajos filtrada (`#work/identity`…). En `WORKS`, `sv:[...]` dice en qué servicios aparece cada trabajo. `pics` son las fotos que aparecen al pasar el mouse.
- `FEATURED`: los proyectos destacados, que se deslizan solos de costado (y más rápido al scrollear). `url:"#p-crudda/pistacho"` abre Crudda con el filtro Pistacho ya elegido.

### Agregar un video que se reproduzca solo en la grilla
Subí un MP4 corto y liviano (5 a 10 segundos, sin sonido) a una carpeta `video/` y sumale `mp4:"video/nombre.mp4"` al trabajo en `WORKS`.

### Cambiar tu experiencia, estudios, cursos, herramientas o idiomas
Están en `EXPERIENCE`, `EDUCATION`, `COURSES`, `TOOLS` y `LANGS` dentro de `js/content.js`. Para un trabajo actual, `end:null` muestra "Present / Actualidad".

### Cambiar la tipografía del nombre
En `css/styles.css`, buscá `--serif:` y cambiá `"Fraunces"` por la tipografía nueva. Si es de Google Fonts, también hay que cambiar el link de fuentes en `index.html`.

## Tamaño de las imágenes
- Ancho recomendado: entre 1600 y 2000 px, en JPG con calidad 80–85 %.
- Tratá de que cada imagen pese menos de 500 KB, así la página carga rápido.
