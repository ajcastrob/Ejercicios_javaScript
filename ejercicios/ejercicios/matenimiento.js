function getPromptOil() {
  while (true) {
    let questionOil = prompt("¿El carro tiene aceite? (s/n) ");

    if (
      questionOil.toLowerCase() === "s" ||
      questionOil.toLowerCase() === "n"
    ) {
      return questionOil;
    }
    console.log("Opción inválida.");
  }
}

function getPromptWater() {
  while (true) {
    let questionWater = prompt("¿El carro tiene agua? (s/n) ");

    if (
      questionWater.toLowerCase() === "s" ||
      questionWater.toLowerCase() === "n"
    ) {
      return questionWater;
    }
    console.log("Opción inválida.");
  }
}

function getPromptTires() {
  while (true) {
    let questionTires = prompt("¿El carro tiene aceite? (s/n) ");

    if (
      questionTires.toLowerCase() === "s" ||
      questionTires.toLowerCase() === "n"
    ) {
      return questionTires;
    }
    console.log("Opción inválida.");
  }
}

function checkResponse(responseO, responseW, responseT) {
  if (responseO === "s" && responseW === "s" && responseT === "s") {
    return "El carro está en buenas condiciones.";
  }

  return "El carro necesita mantenimiento...";
}

let responseOil = getPromptOil();
let responseWater = getPromptWater();
let responseTires = getPromptTires();
let responseDef = checkResponse(responseOil, responseWater, responseTires);
console.log(responseDef);
