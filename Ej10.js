// Pide al usuario que ingrese un número del 1 al 7 y muestra el día de la semana correspondiente. 
// Si el número no está dentro de ese rango, muestra un mensaje de error.

const prompt = require('prompt-sync')();

let dia = parseInt(prompt("Ingresá un número del 1 al 7: "));

if (dia === 1) {
    console.log("Lunes, fuerza!");

} else if (dia === 2) {
    console.log("Martes, vamos, vos podes!");

} else if (dia === 3) {
    console.log("Miércoles, ya llegamos a la mitad!");

} else if (dia === 4) {
    console.log("Jueves, hoy se sale!!");

} else if (dia === 5) {
    console.log("Viernes, qué felicidaaaad!!");

} else if (dia === 6) {
    console.log("Sábado, cena con amigxs!!");

} else if (dia === 7) {
    console.log("Domingo, playita!!");

} else {
    console.log("Error: Ingresaste un número inválido. Debe ser entre 1 y 7.");
}