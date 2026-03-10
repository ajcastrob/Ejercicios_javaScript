function getMember() {
  while (true) {
    let isMember = prompt("¿Eres miembro? (s/n) ");

    if (isMember.toLowerCase() === "s" || isMember.toLowerCase() === "n") {
      return isMember;
    }

    console.log("Opción inválida.");
  }
}

function getAccess(member) {
  if (member.toLowerCase() == "n") {
    let clientAutorization = prompt(
      "¿Tienes una autorización por un miembro? (s/n) ",
    );
    if (clientAutorization.toLowerCase() == "s") {
      return "Permitido acceso.";
    }
  } else if (member.toLowerCase() == "s") {
    let cuota = prompt("¿Has pagado tu cuota? (s/n)");

    if (cuota.toLowerCase() === "s") {
      return "Permitido acceso.";
    } else {
      return "Acceso no permitido.";
    }
  }

  return "Acceso no permitido";
}

let member = getMember();
let response = getAccess(member);
console.log(response);
