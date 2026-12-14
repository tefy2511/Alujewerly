// =====================================================
// AYUDAS PARA FOTOS Y VIDEOS
// =====================================================

function esVideo(ruta) {
  return /\.(mp4|webm|ogg)$/i.test(ruta);
}

// Primera foto del producto (para la miniatura del carrito)
function primeraImagen(imagenes) {
  return imagenes.find(function (ruta) {
    return !esVideo(ruta);
  }) || "";
}
