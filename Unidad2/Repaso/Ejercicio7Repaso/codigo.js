const seleccionado = document.getElementById('ciudades');
const btnMostrar = document.getElementById('mostrar');
const divMostrar = document.getElementById('texto');

function mostrarInformacion() {
    const indice = seleccionado.selectedIndex;
    const codigo = seleccionado.value;
    const opcionSeleccionada = seleccionado.options[indice].text;

    divMostrar.innerHTML = "Ciudad seleccionada: " + opcionSeleccionada + " || Indice: " + indice + " || Codigo: " + codigo;
}

btnMostrar.addEventListener('click', mostrarInformacion);

seleccionado.addEventListener('change', mostrarInformacion);