const formulario = document.getElementById('formulario');
const mensaje = document.getElementById('mensaje');

formulario.addEventListener('submit', function(evento){
    //Evitamos el envio del formulario
    evento.preventDefault();

    //Creamos una variable errores
    let errores = [];

    const nombre = document.getElementById('nombre');
    const apellidos = document.getElementById('apellidos');
    const email = document.getElementById('correo');
    const edad = document.getElementById('edad');

    const nombreValor = nombre.value.trim();
    const apellidosValor = apellidos.value.trim();
    const emailValor = email.value.trim();
    const edadValor = Number(edad.value);

    if (nombreValor === ''){
        errores.push('El nombre que has introducido es erroneo');
    }
    if (apellidosValor === ''){
        errores.push('Los apellidos que has introducido son incorrectos');
    }
    if (emailValor === ''){
        errores.push('El email que has introducido es erroneo');
    }
    if (edad.value === '' || edadValor < 18 || edadValor > 100){
        errores.push('La edad tiene que estar entre 18 y 100 años');
    }

    //Limpiamos el mensaje anterior
    mensaje.innerHTML = '';

    if (errores.length === 0) {
        mensaje.innerHTML = 'Nombre: ' + nombreValor + '<br>'
            + 'Apellidos: ' + apellidosValor + '<br>'
            + 'Email: ' + emailValor + '<br>'
            + 'Edad: ' + edadValor;
        formulario.reset();
    } else {
        errores.forEach((error) => {
            mensaje.innerHTML += error + '<br>';
        });
    }
});
