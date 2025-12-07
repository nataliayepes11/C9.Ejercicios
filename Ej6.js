// Pide al usuario que ingrese su edad y verifica si es mayor o menor de edad.
// Muestra un mensaje personalizado según el caso.

const prompt = require (`prompt-sync`)();

let edad = parseInt(prompt("Ingrese su edad: "));

if (edad >= 21) {
    console.log("Podes ingresar, sos mayor de edad!!");

} else {
    console.log("Lamentablemente, no podes ingresar, ya que sos menor de edad.");
}