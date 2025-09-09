document.addEventListener('DOMContentLoaded', function() {
    document.getElementById("productos").innerHTML = renderProductos();
});

function renderProductos() {
    let html = '';
    productos.forEach(producto => {
        html += `
            <div class="col s12 m3">
                <div class="card blue-grey darken-1">
                    <div class="card-image">
                        <img src="${producto.url}" alt="${producto.nombre}" onmouseover="this.src='${producto.url2}'" onmouseout="this.src='${producto.url}'" style="cursor:pointer;">
                    </div>
                    <div class="card-content white-text">
                        <span class="card-title">${producto.nombre}</span>
                        <p>${producto.descripcion}</p>
                        <p>Precio: $${producto.precio}</p>
                    </div>
                    <div class="card-action">
                        <a href="producto.html?id=${producto.id}">Comprar</a>
                    </div>
                </div>
            </div>
        `;
    });
    return html;
}

function cambiarImagen(imgElem, url1, url2) {
    if (imgElem.src.endsWith(url1.replace("..", ""))) {
        imgElem.src = url2;
    } else {
        imgElem.src = url1;
    }
}