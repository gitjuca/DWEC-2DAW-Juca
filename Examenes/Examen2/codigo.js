    // APARTADO JS DEL DOCUMENTO ============================================================================
    const pestanas = document.querySelectorAll(".pestana");

    const formularios = document.querySelectorAll(".formulario");


    pestanas.forEach(function(pestana) {

        pestana.addEventListener("click", function() {

            // Obtener el formulario asociado
            const formularioId = this.dataset.formulario;

            // Quitar la clase activa de todas las pestañas
            pestanas.forEach(function(p) {
                p.classList.remove("activa");
            });

            // Ocultar todos los formularios
            formularios.forEach(function(formulario) {
                formulario.classList.remove("activo");
            });

            // Activar la pestaña pulsada
            this.classList.add("activa");

            // Mostrar el formulario correspondiente
            document
                .getElementById("formulario-" + formularioId)
                .classList.add("activo");

        });

    });

    //APARTADO JS DEL FORMULARIO ==================================================================================

const dni = document.getElementById("dni");
const nombre = document.getElementById("nombre");
const apellidos = document.getElementById("apellidos");
const cargo = document.querySelector("cargo");
const btnGuardar = document.getElementById("btnGuardar");
const listaEmpleados = document.getElementById("tabla-empleados");
const btnReset = document.getElementById("btn-restablecer");
const btnBuscar = document.getElementById("btnBuscar");
const buscarDNI = document.getElementById("buscar-dni");

//Creacion de clases: ================================================

class Empleado{
    constructor(dni, nombre, apellidos, cargo){
        this.dni = dni;
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.cargo = cargo;
    }

    getDni(){
        return this.dni;
    }
    setDni(newDNI){
        this.dni = newDNI;
    }

    getNombre(){
        return this.nombre;
    }
    setNombre(newNombre){
        this.nombre = newNombre;
    }

    getApellidos(){
        return this.apellidos;
    }
    setApellidos(newApellidos){
        this.apellidos = newApellidos;
    }

    getCargo(){
        return this.cargo;
    }
    setCargo(newCargo){
        this.cargo = newCargo;
    }

    imprimirEmpleado(){
        return this.dni + ", " + this.nombre + ", " + this.apellidos + ", " + this.cargo;
    }
}

class Empresa{
    constructor(){
        this.empleados = [];
    }

    imprimirEmpresa(){
        todosEmpleadosString = "";

        this.empleados.forEach(empleado => {
            todosEmpleadosString += empleado.imprimirEmpleado() + " || ";
        });

        return todosEmpleadosString;
    }

    busca(dni){
        empleadoEncontrado = null;
        this.empleados.forEach(empleado => {
            if (empleado.getDni === dni){
                empleadoEncontrado = empleado;
            }
        });

        return empleadoEncontrado;
    }

    agregarEmpleado(empleado){
        this.empleados.push(empleado);
    }
}

//Funcionalidad Botones y formulario: ================================================
    empresaNueva = new Empresa();

btnGuardar.addEventListener("click", () => {
    empleadoNuevo = new Empleado(dni.value, nombre.value, apellidos.value, "directivo");
    empresaNueva.agregarEmpleado(empleadoNuevo);

    listaEmpleados.innerHTML += `
            <tbody>

                <tr>
                    <th>${dni.value}</th>
                    <th>${nombre.value}</th>
                    <th>${apellidos.value}</th>
                    <th></th>
                </tr>

            </tbody>
            `
});

btnBuscar.addEventListener("click", () => {
        dniEncontrado = empresaNueva.busca(buscarDNI.value);
        if (dniEncontrado){
            listaEmpleados.innerHTML = `
            <thead>
                <tr>
                    <th>DNI</th>
                    <th>Nombre</th>
                    <th>Apellidos</th>
                    <th>Cargo</th>
                </tr>
            </thead>

            <tbody>

                <tr>
                    <th>${empresaNueva.busca(dniEncontrado).getDni}</th>
                    <th>${empresaNueva.busca(dniEncontrado).getNombre}</th>
                    <th>${empresaNueva.busca(dniEncontrado).getApellidos}</th>
                    <th>${empresaNueva.busca(dniEncontrado).getCargo}</th>
                </tr>

            </tbody>
            `
        }
    });