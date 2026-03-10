let nombres = ["José", "Luis", "Pedro", "Lucía"];
console.log(nombres);

// nombres[10] = "Ana";
// console.log(nombres);
//Recorrer arrays
//Forma 1:
// for (let i = 0; i < nombres.length; i++) {
//   console.log(nombres[i]);
// }

//For of
for (let nombre of nombres) {
  console.log(nombre);
}
