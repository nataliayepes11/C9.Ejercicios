//Declara una variable nombre y pide al usuario que ingrese su nombre. 
// Verifica si el nombre ingresado es igual a tu nombre

const prompt = require('prompt-sync')();

let miNombre = "Natalia"; 
let nombreUsuario = prompt("Ingresá tu nombre: ");

if (nombreUsuario === miNombre) {
  console.log("Somos tocayas!!");
} else {
  console.log("No tenemos el mismo nombre.");
}
