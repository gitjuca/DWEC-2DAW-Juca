const form = document.getElementById("myForm");
let boton = form.elements[0];

boton.addEventListener("click", () => {
  const h = document.getElementById("hombre");
  const m = document.getElementById("mujer");

  if (h.checked) {
    alert("Eres un hombre");
  } else if (m.checked) {
    alert("Eres una mujer");
  } else {
    alert("No has indicado sexo");
  }
});

let nuevoSexo = document.getElementById("nuevoSexo");
let botonSexo = document.getElementById("BaddSexo");
let cajaBR = document.getElementById("cajaBR")

nuevoSexo.addEventListener("click", () => {
  event.preventDefault();
  cajaBR.innerHTML += "<input name='sexo' type='radio' value'Otro'>" + nuevoSexo.value;
})

botonSexo.addEventListener("click", () => {

})