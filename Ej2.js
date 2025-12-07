//Define dos constantes, RANGO_MINIMO y RANGO_MAXIMO, con valores numéricos de tu elección.
//Pide al usuario que ingrese un número y verifica si está dentro del rango definido por las constantes.

const prompt = require (`prompt-sync`)();

const RANGO_MINIMO = 11;
const RANGO_MAXIMO = 45;

let numeroUsuario = parseFloat(prompt ("Ingrese un número para verificar si está dentro del rango: "));

if (numeroUsuario >= RANGO_MINIMO && numeroUsuario <= RANGO_MAXIMO) {
    console.log("Excelente, el número está dentro del rango!! ");
} else {
    console.log("Lamentablemente, el número está fuera del rango. ");
}

