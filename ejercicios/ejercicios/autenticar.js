function checkPassword() {
  let clave = "alex23";

  while (true) {
    let password = prompt("Ingrese la clave: ");

    if (password.toLowerCase() === clave) {
      return "Ingreso al sistema...";
    }

    console.log("Clave inválida.");
  }
}

acceptPassword = checkPassword();
console.log(acceptPassword);
