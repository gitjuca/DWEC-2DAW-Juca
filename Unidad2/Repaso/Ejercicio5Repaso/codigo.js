const btnMostrar = document.getElementById('btnMostrar');
const btnSeleccionar = document.getElementById('seleccionarTodos');
const btnDesmarcar = document.getElementById('desmarcarTodos');
const divMostrar = document.getElementById('lenguajes');

function escogerSeleccionados() {
    const seleccionados = document.querySelectorAll('input[name="lenguajes"]:checked');

    return Array.from(seleccionados).map(checkbox => checkbox.id);
}

btnMostrar.addEventListener('click', () => {
    const marcados = escogerSeleccionados();
    if (marcados.length > 0){
        divMostrar.textContent = "Lenguajes seleccionados: " + marcados.join(", ");
    }else {
        divMostrar.textContent = "Aun no has seleccionado ningun lenguaje";
    }
});