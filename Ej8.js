// Pide al usuario que ingrese las longitudes de los tres lados de un triángulo.
// Determina y muestra si el triángulo es equilátero, isósceles o escaleno. 
// (Investiga sobre los triángulos para determinar la formula)

const prompt = require('prompt-sync')();

let ladoA = parseFloat(prompt("Lado A: "));
let ladoB = parseFloat(prompt("Lado B: "));
let ladoC = parseFloat(prompt("Lado C: "));

if (ladoA === ladoB && ladoA === ladoC) {
    console.log("El triángulo es EQUILÁTERO (pues sus 3 lados son de igual medida).");

} else if (ladoA === ladoB || ladoA === ladoC || ladoB === ladoC) {
    console.log("El triángulo es ISÓCELES (ya que 2 de sus lados miden lo mismo).");

} else {
    console.log("Es triángulo es ESCALENO (dado que todos sus lados miden distinto).");
}