function leerCookie() {
    let cookies = document.cookie.split("; ");

    for (let i = 0; i < cookies.length; i++) {
        let partes = cookies[i].split("=");
        // Si la cookie es la del carrito, devolvemos su contenido
        if (partes[0] === "carrito") {
            return decodeURIComponent(partes[1]);
        }
    }

    return "";
}

// Botón "Comprar producto": añade el producto escrito al carrito (a la cookie)
function comprarProducto() {
    let cantidad = document.getElementById("cantidad").value;
    let descripcion = document.getElementById("descripcion").value;

    // Si algún campo está vacío o la cantidad no es un número, no se añade
    if (cantidad === "" || descripcion === "" || isNaN(cantidad)) {
        alert("Escribe una cantidad numérica y una descripción");
        return;
    }

    let carrito = leerCookie();

    // Si el carrito está vacío, el producto es el primero; si no, se añade detrás con "|"
    if (carrito === "") {
        carrito = cantidad + ":" + descripcion;
    } else {
        carrito = carrito + "|" + cantidad + ":" + descripcion;
    }

    document.cookie = "carrito=" + encodeURIComponent(carrito) + "; max-age=86400; path=/";

    document.getElementById("cantidad").value = "";
    document.getElementById("descripcion").value = "";
}

// Botón "Ver carrito": muestra por consola los productos del carrito y el total
function verCarrito() {
    let carrito = leerCookie();

    // Si no hay nada en la cookie, avisamos de que el carrito está vacío
    if (carrito === "") {
        console.log("El carrito está vacío");
        return;
    }

    let productos = carrito.split("|");
    let total = 0;

    console.log("===== CARRITO =====");
    for (let i = 0; i < productos.length; i++) {
        let datos = productos[i].split(":");
        console.log(datos[0] + " " + datos[1]);
        total = total + Number(datos[0]);
    }
    console.log("TOTAL de productos: " + total);
}
