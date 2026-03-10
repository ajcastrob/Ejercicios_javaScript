function getNotes() {
  let num1 = parseFloat(prompt("Ingrese la primera nota: "));
  let num2 = parseFloat(prompt("Ingrese la segunda nota: "));
  let num3 = parseFloat(prompt("Ingrese la tercera nota: "));

  let counter = 0;

  if (num1 >= 8) {
    counter++;
  }

  if (num2 >= 8) {
    counter++;
  }

  if (num3 >= 8) {
    counter++;
  }

  if (counter >= 2) {
    return "El alumno aprobó.";
  } else {
    return "El alumno reprobó.";
  }
}

let response = getNotes();
console.log(response);
