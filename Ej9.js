// Define una constante PI con el valor de pi (3.14159). 
// Pide al usuario que ingrese el radio de un círculo y calcula su área y perímetro utilizando la constante PI.

const prompt = require('prompt-sync')();

const PI = 3.14159;
let radio = parseFloat(prompt("Ingrese el radio expresado en cm: "));


let area = PI * radio * radio;
let perimetro = 2 * PI * radio;

console.log("El área mide: " + area + " cm");
console.log("El perímetro mide: " + perimetro + " cm");
