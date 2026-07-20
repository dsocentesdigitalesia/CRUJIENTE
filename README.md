# Crujiente — Recetario Air Fryer (Argentina)

App web responsive (PWA) con **312 recetas para freidora de aire**, curadas a partir
de 5 ebooks, clasificadas por categoría y adaptadas al español rioplatense
(papa, palta, zapallito, chauchas, morrón, choclo, langostinos, voseo en las
instrucciones, etc.).

## Cómo probarla ahora mismo

No necesita instalación ni build. Es HTML/CSS/JS puro.

1. Descomprimí la carpeta `airfryer-app`.
2. Abrí `index.html` con doble clic, **o** mejor todavía, serví la carpeta con
   cualquier servidor estático (recomendado, para que el modo offline funcione):
   ```bash
   cd airfryer-app
   python3 -m http.server 8080
   # abrí http://localhost:8080 en el navegador del celular o la compu
   ```
3. Desde el celular (Chrome/Safari): abrí el link y usá **"Agregar a pantalla
   de inicio"** — con `manifest.json` y `sw.js` ya incluidos, queda instalada
   como una app nativa, con ícono propio y funcionando sin conexión.

## Sobre las imágenes

Cada receta muestra una **foto real**, no un ícono. Las fotos vienen de
**Unsplash**, un banco de imágenes cuya licencia permite uso comercial y no
comercial, sin necesidad de atribución (aun así, dejamos los créditos abajo
por buena práctica).

**Importante para que sepas exactamente qué estás mostrando:** son fotos
*representativas del tipo de plato* (ej: una foto de pollo asado para todas
las recetas de pollo entero, una foto de papas fritas para todas las
recetas de ese estilo), **no una foto de cada receta puntual**. Conseguir
una foto única y verificada para cada una de las 312 recetas no es viable
con bancos de imágenes gratuitos — pero sí se puede tener una foto real y
apetitosa para cada una de las ~23 categorías de plato que cubren toda la
base de recetas.

Si en algún momento sacás fotos propias de cada receta (o las comprás/
encargás), cada receta tiene un campo `photo` en `js/data.js` (hoy en
`null`) que tiene **prioridad sobre la foto de banco**: completándolo con
una URL, esa receta puntual pasa a mostrar tu foto real en vez de la
genérica.

```js
{ id: "pollo-asado", title: "Pollo Asado", ..., photo: "https://tu-sitio.com/fotos/pollo-asado.jpg" }
```

Si la foto de banco tampoco existiera para algún plato nuevo que agregues,
la app cae de forma automática a una ilustración propia (ver `js/icons.js`)
— nunca queda una receta sin imagen.

### Créditos de las fotos (Unsplash License — unsplash.com/license)

| Tipo de plato | Fotógrafo/a |
|---|---|
| Huevo | Christian Cueni |
| Tostada/palta | Salman Sidheek |
| Muffin | Alina Karpenko |
| Granola | Matilda Jarl |
| Alitas de pollo | Zayed Ahmed Zadu |
| Pollo entero | Hayley Ryczek |
| Albóndigas | Vincent Dörig |
| Bife/carne | Tim Toomey |
| Langostinos | Natilyn Hicks Photography |
| Pescado | Ruyan Ayten |
| Papa rellena | Yolanda Djajakesukma |
| Papas fritas | Cosmin Ursea |
| Zapallo | Kelly Sikkema |
| Verduras asadas | Christina Rumpf |
| Falafel | Ashish Sam |
| Nachos | Spencer Davis |
| Picada de quesos | Rebecca Orlov |
| Pan | Olga Petnyunene |
| Pizza | Diliara Garifullina |
| Tarta | Keriliwi |
| Cookies | Joyful |
| Torta de chocolate | Louis Hansel |
| Fruta asada | Ksenia Pixelesse |

## Qué incluye

- **Buscador** por nombre de receta o ingrediente.
- **Filtro por categoría** (Desayunos, Pollo, Carnes, Pescados y Mariscos,
  Papas, Verduras, Snacks, Panes, Postres).
- **Favoritos** guardados en el dispositivo (localStorage).
- **Calculadora de porciones**: reescala automáticamente las cantidades de
  ingredientes.
- **Lista de compras** que agrupa por receta y permite tildar lo que ya
  compraste.
- **Modo cocina**: un paso a la vez, con temporizador circular cuando el
  paso menciona minutos de cocción (con vibración y aviso al terminar).
- **Instalable (PWA)**: ícono, splash, funciona sin conexión una vez
  cargada la primera vez.

## Estructura de archivos

```
airfryer-app/
├── index.html          → toda la estructura de la app (una sola página)
├── css/styles.css       → sistema de diseño (colores, tipografías, layout)
├── js/data.js            → base de datos de las 312 recetas
├── js/app.js             → toda la lógica (buscador, favoritos, modo cocina, etc.)
├── manifest.json         → configuración de instalación como app
├── sw.js                 → service worker (funcionamiento sin conexión)
└── icons/                → íconos de la app
```

## Para publicarla / "venderla"

**Opción rápida — hosting web:**
Subí la carpeta tal cual a [Netlify](https://app.netlify.com/drop),
[Vercel](https://vercel.com) o GitHub Pages. Al ser archivos estáticos, no
hace falta backend ni base de datos. Con eso ya tenés una URL pública
instalable como PWA.

**Opción tienda de apps (Google Play / App Store):**
Esta app ya cumple los requisitos de una PWA instalable. Para empaquetarla
como app nativa y subirla a las tiendas, se puede envolver con
[Capacitor](https://capacitorjs.com/) o [PWABuilder](https://www.pwabuilder.com/)
sin reescribir nada del código.

**Cosas a definir antes de monetizarla** (no incluidas todavía, son
decisiones de negocio más que de desarrollo):
- Ícono y nombre definitivos de marca (el actual, "Crujiente", es una
  propuesta editable en `manifest.json` y en el `<h1>` del header).
- Si va a ser de pago único, suscripción o con anuncios, hace falta un
  backend simple (autenticación + validación de compra) — hoy la app es
  100% cliente, sin servidor.
- Fotos reales de los platos (hoy cada receta usa un ícono de categoría en
  vez de foto, para evitar usar imágenes de terceros sin derechos).
- Política de privacidad / términos, obligatorios en las tiendas de apps.

## Fuentes y curación

Las recetas se extrajeron de 5 ebooks de recetas para air fryer (más un
sexto libro escaneado que se dejó de lado a pedido). Sobre un total de
~1100 recetas parseadas, se filtraron duplicados y fragmentos mal
extraídos, y se seleccionaron 312 con buena variedad por categoría. El
vocabulario y las instrucciones se adaptaron al uso rioplatense
(voseo + términos argentinos); en frases largas o poco frecuentes puede
quedar alguna construcción con "tú" sin convertir — es una adaptación
automática, no una revisión manual receta por receta.
