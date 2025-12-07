//Declara dos variables booleanas condicion1 y condicion2.
//Pide al usuario que ingrese dos valores booleanos (true o false) 
//y muestra el resultado de diversas combinaciones lógicas.

const prompt = require (`prompt-sync`)();

console.log("Por favor ingrese 'true' o 'false' en minúsculas."); 

//Si el usuario escribe "true", la variable será verdadera, sino será falsa.

let condicion1 = prompt("Ingrese el primer valor booleano: (true o false): ") === `true`;
let condicion2 = prompt("Ingrese el segundo valor booleano: (true o false): ") === `true`;

//Mostrar en la terminal las diversas combinaciones lógicas

console.log("---Resultados lógicos---");
console.log("AND (&&): " + (condicion1 && condicion2)); // Ambas deben ser verdaderas.
console.log("OR (||): " + (condicion1 || condicion2)); // Una tiene que ser verdadera.
console.log("NOT condicion1 (!): " + (!condicion1)); // Invierte el valor.
