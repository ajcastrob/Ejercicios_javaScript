function getNumbers() {
  let num1 = parseFloat(prompt("Ingrese el primer número: "));
  let num2 = parseFloat(prompt("Ingrese el segundo número: "));

  return [num1, num2];
}

function checkLargestNumber(num1, num2) {
  if (num1 > num2) {
    return `El número ${num1} es mayor a ${num2}.`;
  } else if (num1 < num2) {
    return `El número ${num2} es mayor a ${num1}.`;
  } else {
    return `Los números son iguales.`;
  }
}

[num1, num2] = getNumbers();
response = checkLargestNumber(num1, num2);
console.log(response);
