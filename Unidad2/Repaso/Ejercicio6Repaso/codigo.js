const lenguajes = [
    "JavaScript",
    "Python",
    "Java",
    "C#",
    "PHP",
    "C++"
];
const contenedor = document.getElementById("lenguajes");

contenedor.innerHTML = 
"Elije los lenguajes que eliges: " + '<br>' +
lenguajes.map(
    (lenguaje) => '<input type="checkbox">' + lenguaje
).join(" ");