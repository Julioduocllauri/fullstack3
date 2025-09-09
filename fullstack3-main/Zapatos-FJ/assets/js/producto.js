document.addEventListener('DOMContentLoaded', function() {
    renderProducto();
});

function renderProducto() {
    const urlParams = new URLSearchParams(window.location.search);
    const producto = urlParams.get('id');
    const productoEncontrado = productos.find(p => p.id == producto);
    if (productoEncontrado) {
        document.getElementById("tituloProducto").innerText = productoEncontrado.nombre;
        document.getElementById("imgProducto").src = productoEncontrado.url;
        document.getElementById("valorProducto").innerText = productoEncontrado.precio;
        document.getElementById("descripcionProducto").innerText = productoEncontrado.descripcion;
        
    } else {
        document.getElementById("tituloProducto").innerText = "Producto no encontrado";
    }
}