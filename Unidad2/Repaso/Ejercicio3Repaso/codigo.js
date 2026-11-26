const mostrarDiv = document.getElementById('lenguajes');
const btnMostrar = document.getElementById('btnMostrar')

function escogerSeleccionados(){
    const marcados = document.querySelectorAll('input[name="lenguajes"]:checked');
    return Array.from(marcados).map(checkbox => checkbox.id);
}

btnMostrar.addEventListener('click', () => {
    const seleccionados = escogerSeleccionados();
    if (seleccionados.length > 0){
        mostrarDiv.textContent = "Lenguajes seleccionados: " + seleccionados.join(", ");
    }else {
        mostrarDiv.textContent = "Aun no has seleccionado nada";
    }
});

