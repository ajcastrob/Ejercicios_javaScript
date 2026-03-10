function getClientResponse() {
  while (true) {
    let check = prompt("¿Acepta las condiciones de uso? (s/n)");

    if (check.toLowerCase() == "s" || check.toLowerCase() == "n") {
      return check;
    }

    console.log("Opción inválida inválida.");
  }
}

function chekingResponse(response) {
  if (response.toLowerCase() == "s") {
    return "Continuando con el proceso...";
  } else {
    return "No se puede continuar con el proceso si no aceptan los términos y condiciones de uso.";
  }
}

let checUserResponse = getClientResponse();
let responseSystem = chekingResponse(checUserResponse);
console.log(responseSystem);
