//Son tipos de referencia que se almacena en una dirección de memoria.

//Definir el objeto.
let myFirstObject = {};
console.log(typeof myFirstObject);
console.log(myFirstObject);

//Objeto con propiedades.
const person = {
  firtName: "José",
  lastName: "Castro",
  age: 39,
  occupation: "Comunicador",
  city: "Lima",
};
console.log(person.firtName);
console.log(person["occupation"]);

//Elimiar una propiedad.
// delete person["occupation"];
// console.log(person);

//For in
for (const atributo in person) {
  console.log(`${atributo}: ${person[atributo]} `);
}
