// // Para cada una de las funciones que tenemos aquí, pásalas a Arrow Functions

// // Función 1
// function sumar(a, b) {
//   return a + b;
// }
const sumar = (a, b) => a + b;
console.log(sumar(2, 10));

// Función 2
// function cuadrado(numero) {
//   return numero * numero;
// }

const cuadrado = (numero) =>
  `El número ${numero} a la potencia de ${numero} es igual a ` +
  numero * numero;
console.log(cuadrado(5, 2));

// Función 3
// function obtenerUsuario(id) {
//   return { id: id, nombre: "Usuario" + id };
// }

const obtenerUsuario = (id) => ({ id: id, nombre: "Usuario" + id });
console.log(obtenerUsuario(15));

// Función 4
// function procesarLista(lista) {
//   let resultado = [];
//   for (let i = 0; i < lista.length; i++) {
//     resultado.push(lista[i] * 2);
//   }
//   return resultado;
// }

const procesarLista = (lista) => {
  let resultado = [];
  for (let i = 0; i < lista.length; i++) {
    resultado.push(lista[i] * 2);
  }
  return resultado;
};

console.log(procesarLista([1, 4, 8, 6]));

//Segunda versión
const procesarLista2 = (lista) => lista.map((num) => num * 2);
console.log(procesarLista2([2, 4, 6, 8]));

//Función 5
// (function() {
//   console.log("Ejecutando una IIFE");
// })();

(() => {
  console.log("Ejecutando una IIFE");
})();

// Función 6
// const objeto = {
//   id: 10,
//   obtenerId: function() {
//     return this.id;
//   }
// };

const objeto = () => ({
  id: 10,
  obtenerId: function () {
    return this.id;
  },
});

console.log(objeto());
console.log(objeto().obtenerId());

// Función 7
const temporizador = {
  mensaje: "Listo!",
  iniciar: function() {
    setTimeout(function() {
      console.log(this.mensaje);
    }, 1000);
  }
};
