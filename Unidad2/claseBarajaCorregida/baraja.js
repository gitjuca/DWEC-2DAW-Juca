class Carta {
    constructor(numero, palo){
    if (numero === undefined && palo === undefined) {
            this.numero = 1;
            this.palo = 'c';
        }else if (numero < 1 || numero > 13 || !Number.isInteger(numero)) {
            throw new ExcepcionesCarta("El número de la carta debe ser un número entero entre 1 y 13.");
        }else {
            this.numero = numero;
            this.palo = palo;
        }
        this.robada = false;
    }
     
    getNumero() {
    return this.numero;
    }

    getPalo() {
        return this.palo;
    }

    setNumero(nuevoNumero) {
        if (nuevoNumero < 1 || nuevoNumero > 13 || !Number.isInteger(nuevoNumero)) {
            throw new ExcepcionesCarta("El número de la carta debe ser un número entero entre 1 y 13.");
        }
        this.numero = nuevoNumero;
    }

    setPalo(nuevoPalo) {
        const palosValidos = ['c', 'p', 'r', 't'];
        if (!palosValidos.includes(nuevoPalo)) {
            throw new ExcepcionesCarta("El palo debe ser una de estas letras: 'c', 'p', 'r', 't'.");
        }
        this.palo = nuevoPalo;
    }
    roba(){
        this.robada = true;
    }
}

class baraja {
    constructor(){
        this.mazo = [];
    }
    barajar(){

    }
    robar(){

    }
    cortar(){

    }
}

let bNueva = document.getElementById("bNueva");
let bBarajar = document.getElementById("bBarajar");
let bCortar = document.getElementById("bCortar");
let bRobar = document.getElementById("bRobar");
let cartaRobada = document.getElementById("cartaRobada");

//invocar los elementos necesarios
bNueva.addEventListener("click", () =>{

})
bBarajar.addEventListener("click", () =>{
    
})
bCortar.addEventListener("click", () =>{
    
})
bRobar.addEventListener("click", () =>{
    
})