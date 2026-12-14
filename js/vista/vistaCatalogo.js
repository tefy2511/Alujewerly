// =====================================================
// VISTA: CATÁLOGO
// Solo se ocupa de mostrar los productos y el menú.
// Cuando el usuario hace clic avisa al controlador
// mediante alAgregar / alConsultar / alFiltrar.
// =====================================================
class VistaCatalogo {
  constructor(contenedor, menu) {
    this.contenedor = contenedor;
    this.menu = menu;
    this.posiciones = {}; // id del producto -> foto/video que se está viendo
    this.productos = [];

    // El controlador reemplaza estas funciones
    this.alAgregar = function () {};
    this.alFiltrar = function () {};
    this.armarLinkConsulta = function () {
      return "#";
    };

    this.contenedor.addEventListener("click", (evento) => this.manejarClick(evento));
    if (this.menu) {
      this.menu.addEventListener("click", (evento) => this.manejarMenu(evento));
    }
  }

  // ---------- Eventos ----------
  manejarClick(evento) {
    const boton = evento.target.closest("[data-accion]");
    if (!boton) return;

    const id = boton.dataset.id;
    const accion = boton.dataset.accion;

    if (accion === "agregar") {
      // Un producto sin stock no se puede agregar
      const producto = this.productos.find(function (p) {
        return p.id === id;
      });
      if (!producto || producto.disponible === false) return;

      this.alAgregar(id);
      this.confirmarAgregado(boton);
    } else if (accion === "mover") {
      this.moverCarrusel(id, Number(boton.dataset.direccion));
    }
  }

  manejarMenu(evento) {
    const boton = evento.target.closest("button[data-categoria]");
    if (!boton) return;
    this.alFiltrar(boton.dataset.categoria, boton.dataset.subcategoria || "todas");
  }

  confirmarAgregado(boton) {
    // Guardamos el texto original la primera vez, así varios clics seguidos no lo pisan
    if (!boton.dataset.textoOriginal) {
      boton.dataset.textoOriginal = boton.textContent;
    }

    boton.textContent = "¡Agregado!";
    boton.classList.add("agregado");

    clearTimeout(Number(boton.dataset.temporizador));
    const temporizador = setTimeout(function () {
      boton.textContent = boton.dataset.textoOriginal;
      boton.classList.remove("agregado");
    }, 900);
    boton.dataset.temporizador = String(temporizador);
  }

  // ---------- Render ----------
  renderizar(listaProductos) {
    this.productos = listaProductos;

    if (listaProductos.length === 0) {
      this.contenedor.innerHTML =
        '<p class="sin-productos">Todavía no hay productos en esta categoría.</p>';
      return;
    }

    const tarjetas = listaProductos.map((producto) => this.tarjeta(producto)).join("");
    this.contenedor.innerHTML = tarjetas;

    listaProductos.forEach((producto) => this.mostrarMedio(producto));
  }

  tarjeta(producto) {
    const disponible = producto.disponible !== false;
    let flechas = "";

    if (producto.imagenes.length > 1) {
      flechas =
        '<button class="flecha izq" data-accion="mover" data-id="' +
        producto.id +
        '" data-direccion="-1" aria-label="Anterior">‹</button>' +
        '<button class="flecha der" data-accion="mover" data-id="' +
        producto.id +
        '" data-direccion="1" aria-label="Siguiente">›</button>';
    }

    const etiqueta = disponible
      ? ""
      : '<span class="etiqueta-stock">Sin stock</span>';

    const botonAgregar = disponible
      ? '<button class="agregar" data-accion="agregar" data-id="' +
        producto.id +
        '">Agregar</button>'
      : '<button class="agregar" type="button" disabled aria-disabled="true">Sin stock</button>';

    return (
      '<article class="tarjeta' +
      (disponible ? "" : " agotada") +
      '">' +
      '<div class="galeria">' +
      '<div id="medio-' +
      producto.id +
      '" class="medio"></div>' +
      flechas +
      etiqueta +
      "</div>" +
      '<div id="puntos-' +
      producto.id +
      '" class="puntos"></div>' +
      "<h2>" +
      escaparHtml(producto.nombre) +
      "</h2>" +
      '<p class="precio">' +
      textoPrecio(producto.precio) +
      "</p>" +
      '<p class="descripcion">' +
      escaparHtml(producto.descripcion) +
      "</p>" +
      '<div class="acciones">' +
      botonAgregar +
      '<a class="consultar" href="' +
      this.armarLinkConsulta(producto.id) +
      '" target="_blank" rel="noopener" data-accion="consultar" data-id="' +
      producto.id +
      '">Consultar</a>' +
      "</div>" +
      "</article>"
    );
  }

  // ---------- Carrusel ----------
  mostrarMedio(producto) {
    const posicion = this.posiciones[producto.id] || 0;
    const ruta = producto.imagenes[posicion];
    const zona = document.getElementById("medio-" + producto.id);
    if (!zona) return;

    // Un producto sin fotos cargadas muestra un cartel
    if (!ruta) {
      zona.innerHTML = '<div class="medio-vacio">Foto próximamente</div>';
    } else if (esVideo(ruta)) {
      zona.innerHTML =
        '<video src="' + ruta + '" controls playsinline preload="metadata"></video>';
    } else {
      zona.innerHTML =
        '<img src="' + ruta + '" alt="' + escaparHtml(producto.nombre) + '">';

      // Si la foto no existe, mostramos un cartel en lugar del icono roto
      const imagen = zona.querySelector("img");
      imagen.addEventListener("error", function () {
        zona.innerHTML = '<div class="medio-vacio">Foto próximamente</div>';
      });
    }

    const puntos = document.getElementById("puntos-" + producto.id);
    if (!puntos) return;

    puntos.innerHTML = producto.imagenes
      .map(function (medio, numero) {
        const clase = numero === posicion ? "punto activo" : "punto";
        return '<span class="' + clase + '"></span>';
      })
      .join("");
  }

  moverCarrusel(id, direccion) {
    const producto = this.productos.find(function (p) {
      return p.id === id;
    });
    if (!producto) return;

    const total = producto.imagenes.length;
    const actual = this.posiciones[id] || 0;
    this.posiciones[id] = (actual + direccion + total) % total;
    this.mostrarMedio(producto);
  }

  // ---------- Menú ----------
  marcarCategoriaActiva(categoria, subcategoria) {
    if (!this.menu) return;

    this.menu.querySelectorAll("button[data-categoria]").forEach(function (boton) {
      const activo =
        boton.dataset.categoria === categoria &&
        (boton.dataset.subcategoria || "todas") === (subcategoria || "todas");
      boton.classList.toggle("activo", activo);
    });
  }
}
