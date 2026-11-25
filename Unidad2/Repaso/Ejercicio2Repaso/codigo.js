const boton = document.getElementById('btnMostrar');
const mostrarDiv = document.getElementById('nivel');
const radios = document.querySelectorAll('input[name="nivel"]');

function mostrarNivel() {
    let seleccionado = null;

    // Recorremos los radios y comprobamos cuál tiene checked
    radios.forEach(radio => {
        if (radio.checked) {
            seleccionado = radio;
        }
    });

    if (seleccionado) {
        mostrarDiv.textContent = "Tu nivel es: " + seleccionado.value;
    } else {
        mostrarDiv.textContent = "Debes seleccionar un nivel";
    }
}

// Al pulsar el botón
boton.addEventListener('click', mostrarNivel);

// Mostrar el resultado al cambiar de opción
radios.forEach(radio => {
    radio.addEventListener('change', mostrarNivel);
});
