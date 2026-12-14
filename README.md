# Catálogo de joyas — versión MVC

Catálogo estático (HTML + CSS + JavaScript) con carrito y envío del pedido por WhatsApp.
No necesita instalar nada: se abre `index.html` con doble clic.

## Sitios publicados

- Netlify: <https://alujewelry.netlify.app> (link principal para los clientes)
- GitHub Pages: <https://tefy2511.github.io/Alujewerly/> (respaldo, se publica solo con cada cambio en `main`)

## Estructura (MVC)

```
index.html                  Página: menú, catálogo, carrito y botón flotante
estilos.css                 Estilos
imagenes/                   Fotos (.jpg) y videos (.mp4)

js/
  config.js                 Número de WhatsApp y nombre del negocio
  app.js                    Arranque: crea modelos, vistas y controlador
  util/
    formato.js              formatoPrecio(), textoPrecio(), escaparHtml()
    medios.js               esVideo(), primeraImagen()
  modelo/
    productos.js            Lista de productos (datos del negocio)
    carrito.js              Carrito: agregar, restar, eliminar, total, guardado
  servicio/
    whatsappServicio.js     Arma el mensaje y el link wa.me
  vista/
    vistaCatalogo.js        Tarjetas, carrusel de fotos/video y menú
    vistaCarrito.js         Lista del carrito, cantidades, total y botón
  controlador/
    catalogoControlador.js  Une las vistas con los modelos
```

## Cómo se conecta

1. El usuario hace clic (agregar, sumar, restar, cambiar de categoría).
2. La **vista** avisa al **controlador**.
3. El **controlador** modifica el **modelo** (`Carrito` o filtro de productos).
4. El modelo avisa el cambio y el controlador vuelve a dibujar la **vista**.
5. El **servicio de WhatsApp** arma el texto con los productos, las cantidades y el total.

## Qué se puede cambiar fácil

- **Número de WhatsApp**: `js/config.js` → `whatsapp: "3804534795"`.
  Se puede escribir con o sin formato (`+54 9 380 453 4795`). Si son 10 dígitos,
  el servicio agrega `54 9` solo.
- **Precios y descripciones**: `js/modelo/productos.js`.
  Un precio en `0` se muestra como "Precio a consultar" (y así va en el mensaje).
- **Categorías**: cada producto tiene `categoria` (`plata925`, `acero`, `enchapadoOro`)
  y `subcategoria` (`collares`, `aros`, `anillos`, `pulseras`). Los botones del menú
  están en `index.html` y las etiquetas en `js/config.js`.
- **Nombre del negocio**: `js/config.js` → `nombreNegocio`.

## Cómo publicarlo para compartir el link

Los archivos son estáticos: no hace falta servidor ni base de datos.

1. Comprimí la carpeta (ya está creada `catalogo-joyas-web.zip` en el Escritorio).
2. Entrá a **https://app.netlify.com/drop** (gratis, con tu email o cuenta de Google).
3. Arrastrá el ZIP a la página.
4. Te da un link del tipo `https://algo.netlify.app` — ese es el que mandás por WhatsApp.
5. En Netlify podés cambiar el nombre del sitio (`Site settings → Change site name`) para que
   quede algo como `https://joyas-tunombre.netlify.app`.

Después de publicarlo, poné ese link en el `og:image` de `index.html` (está comentado)
para que WhatsApp muestre una foto en la vista previa.

### Alternativas

- **GitHub Pages**: repo público + Settings → Pages. Link `https://usuario.github.io/repo/`.
- **Cloudflare Pages / Vercel**: igual, arrastrando el ZIP o conectando el repo.
- **Archivo único** (sin hosting): se puede empaquetar todo en un solo `.html` con las fotos
  incrustadas, pero pesa ~12 MB y en el celular no siempre se abre bien desde WhatsApp.

## Cosas a tener en cuenta

- La carpeta `imagenes/pulsera-kali-1.jpg` no existe (el producto "Pulsera kali"
  queda sin foto hasta que la agregues con ese nombre).
- El carrito se guarda en el navegador (`localStorage`). Si el navegador bloquea
  el guardado, el carrito funciona igual durante la visita.
- Los videos necesitan estar en formato `.mp4` para que el carrusel los reconozca.
