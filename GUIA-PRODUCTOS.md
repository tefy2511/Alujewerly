# Guía para el dueño del catálogo

Esta guía explica cómo **agregar, quitar, cambiar precios y marcar productos sin stock**.
No hace falta saber programar: es copiar, pegar y cambiar textos.

---

## 1. Las dos carpetas importantes

```
js/modelo/productos.js        ← la LISTA de productos (se edita con el Bloc de notas)
imagenes/productos/           ← las FOTOS y VIDEOS, una carpeta por producto
```

Todo lo demás (diseño, carrito, WhatsApp) no se toca.

---

## 2. Regla de oro para las fotos

Cada producto tiene **su propia carpeta**, y la carpeta se llama **igual que el producto**,
en minúsculas, sin acentos, sin ñ y con guiones en lugar de espacios:

| Producto (en la lista) | Carpeta de fotos                |
| ---------------------- | ------------------------------- |
| `Collar nudo`          | `imagenes/productos/collar-nudo` |
| `Anillo tulipán`       | `imagenes/productos/anillo-tulipan` |
| `Anillo maxi corazón`  | `imagenes/productos/anillo-maxi-corazon` |

Dentro de cada carpeta, las fotos y videos van **numerados**:

```
imagenes/productos/collar-nudo/
    1.jpg      ← primera foto
    2.mp4      ← video
    3.jpg      ← segunda foto
```

- Fotos: `.jpg` · Videos: `.mp4`
- Sin espacios ni acentos en los nombres de archivo (`1.jpg`, `2.jpg`, `3.jpg`...).
- El **orden** de las fotos en la tarjeta lo define la lista `fotos` (ver abajo).

---

## 3. Agregar un producto nuevo

### Paso 1 — Crear la carpeta con las fotos

1. Abrí `imagenes/productos/`.
2. Creá una carpeta nueva con el nombre del producto (ejemplo: `collar-luna`).
3. Copiá las fotos adentro y renombralas `1.jpg`, `2.jpg`, `3.jpg`...
   Los videos, como `4.mp4`.

### Paso 2 — Agregar el producto a la lista

1. Abrí `js/modelo/productos.js` con el **Bloc de notas**
   (clic derecho → Abrir con → Bloc de notas).
2. Buscá el **MODELO PARA COPIAR Y PEGAR** que está al final de la lista.
3. Copiá este bloque y pegalo **antes** de la línea `];`, cambiando los datos:

```js
  {
    nombre: "Collar luna",
    categoria: "plata925",
    precio: 85000,
    descripcion: "Collar con dije de luna, plata 925",
    fotos: ["1.jpg", "2.jpg", "3.mp4"],
  },
```

4. Guardá (`Ctrl + S`) y abrí `index.html` con doble clic para comprobar que aparece.

### Datos de cada línea

| Línea         | Qué poner                                                             |
| ------------- | --------------------------------------------------------------------- |
| `nombre`      | El nombre que se ve en la tarjeta                                     |
| `categoria`   | `plata925`, `acero` o `enchapadoOro`                                   |
| `precio`      | Solo números, sin puntos ni `$` (ej.: `85000`). Si no hay precio: `0`  |
| `descripcion` | Una frase corta                                                       |
| `fotos`       | Los archivos de la carpeta, en el orden que querés que se vean         |

> Si agregás el producto pero **no** creaste la carpeta de fotos, la tarjeta se ve
> igual con el cartel "Foto próximamente". Después agregás las fotos y listo.

---

## 4. Quitar un producto

1. Abrí `js/modelo/productos.js`.
2. Borrá el bloque completo del producto, **desde `{` hasta `},`** (con la coma incluida).
3. Guardá. Ya no aparece en el catálogo.

La carpeta de fotos podés dejarla guardada por si vuelve el producto.

---

## 5. Marcar un producto SIN STOCK

Dentro del bloque del producto agregá esta línea:

```js
    stock: false,
```

Queda así:

```js
  {
    nombre: "Anillo triple",
    categoria: "plata925",
    precio: 60000,
    descripcion: "Tres anillos finos",
    stock: false,
    fotos: ["1.jpg"],
  },
```

Qué pasa en la página:

- Aparece la etiqueta **"Sin stock"** sobre la foto.
- La foto se ve un poco apagada.
- El botón **Agregar** queda desactivado (dice "Sin stock").
- El botón **Consultar** sigue funcionando, por si el cliente quiere preguntar.
- Si alguien lo tenía en el carrito, se le quita solo.

**Cuando vuelve el stock:** borrá la línea `stock: false,` (o poné `stock: true,`).

---

## 6. Cambiar precio, descripción o nombre

Buscá el producto en `js/modelo/productos.js` y cambiá el texto entre comillas:

```js
    precio: 72900,          →   precio: 78000,
    descripcion: "Argollas de plata 925",  →  descripcion: "Argollas finas de plata 925",
```

> Si cambiás el **nombre**, cambiá también el nombre de la carpeta de fotos
> (o agregá `carpeta: "carpeta-vieja",` para que siga usando la anterior).

---

## 7. Cambiar fotos o el orden

- **Agregar una foto:** copiala en la carpeta del producto como `2.jpg` (o el número
  que siga) y sumala a la lista: `fotos: ["1.jpg", "2.jpg"]`.
- **Cambiar el orden:** cambiá el orden dentro de `fotos`.
- **Sacar una foto:** quitá ese nombre de `fotos` (el archivo puede quedar en la carpeta).
- **Primera impresión:** la primera foto de la lista es la que se ve en la tarjeta.

---

## 8. Publicar los cambios

Los cambios se ven recién cuando se publica:

- **Netlify** (`https://alujewelry.netlify.app`): entrar al sitio → **Deploys** →
  arrastrar el archivo `catalogo-joyas-web.zip` del Escritorio en el recuadro
  "Need to update your site?" y esperar que diga **Published**.
- **GitHub Pages** (`https://tefy2511.github.io/Alujewerly/`): se actualiza solo
  cuando los cambios se suben al repositorio.

> Si no querés hacer este paso, pedile a quien te administra el sitio que lo suba.

---

## 9. Si algo sale mal

| Síntoma | Causa más probable | Solución |
| ------- | ------------------ | -------- |
| La página queda en blanco | Falta una coma `,` o una llave `}` en `productos.js` | Deshacer el último cambio (`Ctrl + Z`) y guardar |
| La tarjeta dice "Foto próximamente" | El nombre de la carpeta o del archivo no coincide | Revisar que la carpeta se llame igual que el producto (sin acentos) |
| El producto no aparece en su categoría | `categoria` mal escrita | Tiene que ser `plata925`, `acero` o `enchapadoOro` |
| El precio sale "Precio a consultar" | El precio está en `0` | Poner el número del precio |
| El video no se ve | No es `.mp4` | Convertirlo a `.mp4` |

**Consejo:** antes de publicar, abrí `index.html` con doble clic y revisá que todo
se vea bien. Si algo está mal, no lo publiques.
