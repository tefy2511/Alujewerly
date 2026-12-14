// =====================================================
// MODELO: CARRITO
// Guarda qué productos eligió el cliente y en qué cantidad.
// No sabe nada de HTML: solo datos y reglas.
// Avisa a quien escuche mediante suscribir().
// =====================================================
class Carrito {
  constructor(listaProductos, claveGuardado) {
    this.productos = listaProductos;
    this.claveGuardado = claveGuardado || "carrito-catalogo-joyas";
    this.items = []; // [{ id: "p0", cantidad: 2 }, ...]
    this.oyentes = [];
    this.cargar();
  }

  // ---------- Observadores (para que la vista se entere de los cambios) ----------
  suscribir(oyente) {
    this.oyentes.push(oyente);
  }

  avisar() {
    this.oyentes.forEach(function (oyente) {
      oyente();
    });
  }

  // ---------- Consultas ----------
  buscarProducto(id) {
    return this.productos.find(function (producto) {
      return producto.id === id;
    });
  }

  estaVacio() {
    return this.items.length === 0;
  }

  // Un producto está disponible si existe y no fue marcado con stock: false
  estaDisponible(id) {
    const producto = this.buscarProducto(id);
    return !!producto && producto.disponible !== false;
  }

  cantidadTotal() {
    return this.items.reduce(function (suma, item) {
      return suma + item.cantidad;
    }, 0);
  }

  // Devuelve el carrito "armado": producto + cantidad + subtotal
  obtenerItems() {
    const carrito = this;
    return this.items
      .map(function (item) {
        const producto = carrito.buscarProducto(item.id);
        if (!producto) return null;
        return {
          producto: producto,
          cantidad: item.cantidad,
          subtotal: producto.precio * item.cantidad,
        };
      })
      .filter(function (item) {
        return item !== null;
      });
  }

  total() {
    return this.obtenerItems().reduce(function (suma, item) {
      return suma + item.subtotal;
    }, 0);
  }

  // ---------- Cambios ----------
  agregar(id, cantidad) {
    // No se puede agregar un producto que no existe o que está sin stock
    if (!this.estaDisponible(id)) return false;

    const cantidadAAgregar = cantidad || 1;
    const existente = this.items.find(function (item) {
      return item.id === id;
    });

    if (existente) {
      existente.cantidad += cantidadAAgregar;
    } else {
      this.items.push({ id: id, cantidad: cantidadAAgregar });
    }

    this.guardar();
    this.avisar();
    return true;
  }

  restar(id) {
    const item = this.items.find(function (it) {
      return it.id === id;
    });
    if (!item) return;

    item.cantidad -= 1;

    if (item.cantidad <= 0) {
      this.eliminar(id);
      return;
    }

    this.guardar();
    this.avisar();
  }

  eliminar(id) {
    this.items = this.items.filter(function (item) {
      return item.id !== id;
    });
    this.guardar();
    this.avisar();
  }

  vaciar() {
    this.items = [];
    this.guardar();
    this.avisar();
  }

  // ---------- Persistencia (el carrito sobrevive a recargar la página) ----------
  guardar() {
    try {
      localStorage.setItem(this.claveGuardado, JSON.stringify(this.items));
    } catch (error) {
      // Si el navegador bloquea el guardado, el carrito sigue funcionando en memoria
    }
  }

  cargar() {
    try {
      const guardado = JSON.parse(localStorage.getItem(this.claveGuardado) || "[]");
      if (!Array.isArray(guardado)) return;

      const carrito = this;

      this.items = guardado
        .map(function (item) {
          const valido =
            item &&
            typeof item.id === "string" &&
            typeof item.cantidad === "number" &&
            item.cantidad > 0;
          if (!valido) return null;

          // Si el producto existe y tiene stock, se recupera tal cual
          if (carrito.estaDisponible(item.id)) {
            return { id: item.id, cantidad: item.cantidad };
          }

          // Carritos viejos: los ids eran p0, p1, p2... (posición del producto).
          // Se pasan al id nuevo para no perder lo que el cliente ya había elegido.
          const idViejo = /^p(\d+)$/.exec(item.id);
          if (idViejo) {
            const candidato = carrito.productos[Number(idViejo[1])];
            if (candidato && candidato.disponible !== false) {
              return { id: candidato.id, cantidad: item.cantidad };
            }
          }

          // Si el producto ya no existe o quedó sin stock, no se recupera
          return null;
        })
        .filter(function (item) {
          return item !== null;
        });
    } catch (error) {
      this.items = [];
    }
  }
}
