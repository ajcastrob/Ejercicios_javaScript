function getNumbers() {
  let limitLow = parseFloat(prompt("Ingrese el límite inferior: "));
  let limitTop = parseFloat(prompt("Ingrese el límite superior: "));
  let n1 = parseFloat(prompt("Ingrese el número a buscar: "));
  return [limitLow, limitTop, n1];
}

function checkRange(limitLow, limitTop, n1) {
  if (limitLow <= n1 && limitTop >= n1) {
    return `El número ${n1} se encuentra en el rango ${limitLow} y ${limitTop}.`;
  }

  return `El número ${n1} no se encuentra en el rango.`;
}

[numberLow, numberTop, numberUser] = getNumbers();
limit = checkRange(numberLow, numberTop, numberUser);
console.log(limit);
