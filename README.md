# Catálogo de joyas — versión MVC

Catálogo estático (HTML + CSS + JavaScript) con carrito y envío del pedido por WhatsApp.
No necesita instalar nada: se abre `index.html` con doble clic.

## Sitios publicados

- Netlify: <https://alujewelry.netlify.app> (link principal para los clientes)
- GitHub Pages: <https://tefy2511.github.io/Alujewerly/> (respaldo, se publica solo con cada cambio en `main`)

## Para el dueño del negocio

Todo lo que se cambia a diario está en **dos lugares**:

1. `js/modelo/productos.js` → qué productos hay, precios, descripciones y stock.
2. `imagenes/productos/` → una carpeta por producto con sus fotos y videos.

El paso a paso está en **[GUIA-PRODUCTOS.md](GUIA-PRODUCTOS.md)**.

## Estructura (MVC)

```
index.html                        Página: menú, catálogo, carrito y botón flotante
estilos.css                       Estilos
GUIA-PRODUCTOS.md                 Guía para agregar/quitar productos y marcar stock
README.md                         Este archivo

imagenes/
  productos/                      Una carpeta por producto (el nombre va en minúsculas)
    collar-nudo/
      1.jpg                       Fotos numeradas: 1.jpg, 2.jpg, 3.jpg ...
      2.mp4                       Videos numerados también
    argollas-anto/
      1.jpg
      2.jpg
    ...

js/
  config.js                       Número de WhatsApp y nombre del negocio
  app.js                          Arranque: crea modelos, vistas y controlador
  util/
    formato.js                    formatoPrecio(), textoPrecio(), escaparHtml()
    medios.js                     esVideo(), primeraImagen()
  modelo/
    productos.js                  Lista de productos (lo único que se edita a mano)
    carrito.js                    Carrito: agregar, restar, eliminar, total, guardado
  servicio/
    whatsappServicio.js           Arma el mensaje y el link wa.me
  vista/
    vistaCatalogo.js              Tarjetas, carrusel de fotos/video, "Sin stock" y menú
    vistaCarrito.js               Lista del carrito, cantidades, total y botón
  controlador/
    catalogoControlador.js        Une las vistas con los modelos
```

## Cómo se conecta

1. El usuario hace clic (agregar, sumar, restar, cambiar de categoría).
2. La **vista** avisa al **controlador**.
3. El **controlador** modifica el **modelo** (`Carrito` o filtro de productos).
4. El modelo avisa el cambio y el controlador vuelve a dibujar la **vista**.
5. El **servicio de WhatsApp** arma el texto con los productos, las cantidades y el total.

## Qué se puede cambiar fácil

- **Productos, precios, descripciones y stock**: `js/modelo/productos.js`.
  - Un precio en `0` se muestra como "Precio a consultar" (y así va en el mensaje).
  - `stock: false` muestra el cartel **"Sin stock"**, apaga el botón "Agregar"
    y no deja meterlo en el carrito.
- **Fotos y videos**: `imagenes/productos/<nombre-del-producto>/`.
  La carpeta se llama igual que el producto, sin acentos, sin ñ y con guiones:
  `Anillo tulipán` → `anillo-tulipan`.
- **Número de WhatsApp**: `js/config.js` → `whatsapp: "3804534795"`.
  Se puede escribir con o sin formato (`+54 9 380 453 4795`). Si son 10 dígitos,
  el servicio agrega `54 9` solo.
- **Nombre del negocio**: `js/config.js` → `nombreNegocio`.
- **Categorías**: cada producto tiene `categoria` (`plata925`, `acero`, `enchapadoOro`).
  Los botones del menú están en `index.html` y las etiquetas en `js/config.js`.
  `subcategoria` es opcional, solo si algún día se agregan submenús.

## Cómo publicar los cambios

- **Netlify** (link principal): entrar al sitio → **Deploys** → arrastrar el ZIP
  `catalogo-joyas-web.zip` en "Need to update your site?".
- **GitHub Pages**: se actualiza solo al subir los cambios a la rama `main`
  del repo <https://github.com/tefy2511/Alujewerly> (tarda ~1 minuto).

## Cosas a tener en cuenta

- "Pulsera kali" todavía no tiene foto: al no existir el archivo, la tarjeta muestra
  el cartel "Foto próximamente" en lugar de un icono roto. Cuando la tengas, guardala
  como `imagenes/productos/pulsera-kali/1.jpg`.
- El carrito se guarda en el navegador (`localStorage`). Si el navegador bloquea
  el guardado, el carrito funciona igual durante la visita.
- Los videos necesitan estar en formato `.mp4` para que el carrusel los reconozca.
