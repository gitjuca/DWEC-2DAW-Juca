const tarea = document.getElementById('tarea');
const btnEliminar = document.getElementById('eliminar');
const btnAñadir = document.getElementById('añadir');
const divError = document.getElementById('errores');
const listaTareas = document.getElementById('listaTareas');
const contador = document.getElementById('contador');

// Actualiza el contador con el número de opciones del select
function actualizarContador() {
    contador.textContent = listaTareas.options.length;
}

btnAñadir.addEventListener('click', (e) => {
    e.preventDefault(); // con paréntesis, para que no se recargue la página

    const tareaSinEspacios = tarea.value.trim();

    if (tareaSinEspacios === "") {
        divError.innerHTML = '<p>No puedes dejar el texto en blanco</p>';
    } else {
        divError.innerHTML = ''; // borramos el error anterior
        const opcion = new Option(tareaSinEspacios, tareaSinEspacios);
        listaTareas.add(opcion);
        tarea.value = '';        // limpiamos el campo
        actualizarContador();
    }

    tarea.focus(); // devolvemos el foco al campo
});

btnEliminar.addEventListener('click', (e) => {
    e.preventDefault();

    if (listaTareas.selectedIndex === -1) {
        divError.innerHTML = '<p>No has seleccionado ninguna tarea</p>';
        return;
    }

    divError.innerHTML = '';

    // Recorremos de atrás hacia delante para que no se muevan los índices
    for (let i = listaTareas.options.length - 1; i >= 0; i--) {
        if (listaTareas.options[i].selected) {
            listaTareas.remove(i);
        }
    }

    actualizarContador();
});

actualizarContador();
