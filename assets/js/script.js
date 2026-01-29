console.log("Bienvenido a la aplicación básica en JavaScript 🚀");

let numero1 = parseFloat(prompt("Ingresa el primer número:"));
let numero2 = parseFloat(prompt("Ingresa el segundo número:"));

function sumar(a, b) {
  return a + b;
}

function restar(a, b) {
  return a - b;
}

function multiplicar(a, b) {
  return a * b;
}

function dividir(a, b) {
  if (b === 0) {
    return "Error: no se puede dividir por cero";
  }
  return a / b;
}

console.log("Suma:", sumar(numero1, numero2));
console.log("Resta:", restar(numero1, numero2));
console.log("Multiplicación:", multiplicar(numero1, numero2));
console.log("División:", dividir(numero1, numero2));

if (numero1 > numero2) {
  console.log("El primer número es mayor que el segundo.");
} else if (numero1 < numero2) {
  console.log("El segundo número es mayor que el primero.");
} else {
  console.log("Ambos números son iguales.");
}

let frutas = ["manzana", "banana", "naranja", "uva"];
console.log("Lista de frutas:");
for (let i = 0; i < frutas.length; i++) {
  console.log(frutas[i]);
}

function filtrarFrutas(letra) {
  return frutas.filter((fruta) => fruta.startsWith(letra));
}
console.log("Frutas que empiezan con 'm':", filtrarFrutas("m"));

let estudiante = {
  nombre: "Jorge",
  curso: "JavaScript Básico",
  mostrarInfo: function () {
    console.log(`Estudiante: ${this.nombre}, Curso: ${this.curso}`);
  },
};

estudiante.mostrarInfo();

let usuarios = [
  { nombre: "Ana", edad: 20 },
  { nombre: "Luis", edad: 25 },
  { nombre: "Jorge", edad: 30 },
];

usuarios.forEach((usuario) => {
  console.log(`Usuario: ${usuario.nombre}, Edad: ${usuario.edad}`);
});
