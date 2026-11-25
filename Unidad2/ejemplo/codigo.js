// REGLAS DE VALIDACION
let form = document.forms[0];
form.addEventListener("submit", (event) => {
    event.preventDefault();
    let cajaErrores = document.getElementById("errores");
    let hayErrores = false;

    if(!validarDni(form.elements["dni"].value)){
        cajaErrores.innerHTML += "- El DNI introducido es incorrecto <br />";
        hayErrores = true;
    }
    //envio el formulario
    if(!hayErrores){
        form.submit();
    }
});
//1. DNI Correcto
const DNI = document.getElementById("dni");

function validarDni(dni) {
    const comprobacion = /^[0-9]{8}[A-Za-z]$/
    if (!comprobacion.test(dni)) return false;

    const letras = "TRWAGMYFPDXBNJZSQVHLCKE"
    const numero = parseInt(dni.slice(0, 8), 10);
    const letraIntroducida = dni.slice(8).toUpperCase();
    const letraCorrecta = letras[numero % 23];

    return letraIntroducida === letraCorrecta;
}
//2. Algun valor > 3 para nombre y apellidos sin contar blancos
const nombre = document.getElementById("nombre");
const apellidos = document.getElementById("apellidos");

const nombreSinEspacios = nombre.value.trim();
const apellidosSinEspacios = apellidos.value.trim();

if (nombreSinEspacios.value.length < 3 || apellidosSinEspacios.value.length < 3){
    alert("El nombre o apellido no es correcto");
}
//3. Edad entre 18 y 65
//4. Fecha de nacimiento correcta en formado dd/mm/aaaa
//5. Que se haya marcado alguna opcion en tipo de empleado y departamento