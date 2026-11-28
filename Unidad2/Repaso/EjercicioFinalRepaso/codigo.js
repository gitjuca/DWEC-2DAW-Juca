const form = document.getElementById('formulario');
const btnEnviar = document.getElementById("envio")
const nombre = document.getElementById('nombre').value;
const apellidos = document.getElementById('apellidos').value;
const email = document.getElementById('email').value;
const edad = document.getElementById('edad').value;
const divError = document.getElementById('errores');



btnEnviar.addEventListener('click', () => {
    error = [];

    if (nombre === "") {
        error.push("El nombre debe de tener contenido");
    }
    if (apellidos === ""){
        error.push("Los apellidos no pueden estar vacíos");
    }
    if (email === ""){
        error.push("El Email no puede estar vacío");
    }
    if (errores.length > 0) {
        divError.innerHTML = error.join(", ");
    }
});