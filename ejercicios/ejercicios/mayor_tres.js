function getNumbers() {
  let num1 = parseFloat(prompt("Ingrese el primer número: "));
  let num2 = parseFloat(prompt("Ingrese el segundo número: "));
  let num3 = parseFloat(prompt("Ingrese el tercer número: "));

  return [num1, num2, num3];
}

function checkLargestNumber(array) {
  max = array[0];

  for (let i = 0; i < array.length; i++) {
    if (array[i] > max) {
      max = array[i];
    }
  }
  return max;
}

function checkEqualityNumbers(array) {
  num_check1 = array[0];
  num_check2 = array[1];
  num_check3 = array[2];

  if (num_check1 === num_check2) {
    return `${num_check1} y ${num_check2} son iguales`;
  } else if (num_check1 === num_check3) {
    return `${num_check1} y ${num_check3} son iguales`;
  } else if (num_check2 == num_check3) {
    return `${num_check2} y ${num_check3} son iguales`;
  }
}

let maximo_array = getNumbers();
let response = checkLargestNumber(maximo_array);
let response2 = checkEqualityNumbers(maximo_array);
console.log(`El número mayor es ${response}`);
console.log(response2);
