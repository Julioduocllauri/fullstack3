
window.onload = function() {
    var footerDiv = document.getElementById("footer");
    if (footerDiv) {
        footerDiv.innerHTML = footer();
    }
}

function footer() {
    return `
        <div class="container">
            <div class="row">
                <div class="col l6 s12">
                    <h2 class="white-text">JF shoes</h2>
                    <p class="grey-text text-lighten-4">Donde el estilo comienza por los pies.</p>
                </div>
                <div class="col l4 offset-l2 s12">
                    <ul>
                        <li><a class="grey-text text-lighten-3" href="#!">Necesitas Ayuda?</a></li>
                        <li><a class="grey-text text-lighten-3" href="#!">Trabaja con Nosotros</a></li>
                        <li><a class="grey-text text-lighten-3" href="#!">Contactanos</a></li>
                    </ul>
                </div>
            </div>
        </div>
        <div class="footer-copyright">
            <div class="container">
                © 2025 JF shoes
                <a class="grey-text text-lighten-4 right" href="#!">Mas..</a>
            </div>
        </div>
    `
}