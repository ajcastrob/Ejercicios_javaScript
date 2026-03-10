function getQuestions() {
  let response1 = prompt("¿Tienes licencia de conducir? (s/n): ");
  let response2 = prompt("¿No consumes alcohol? (s/n): ");
  let response3 = prompt("¿No tienes problemas de vista? (s/n): ");

  return [response1, response2, response3];
}

function checkResponses(r1, r2, r3) {
  if (
    r1.toLowerCase() === "s" &&
    r2.toLowerCase() === "s" &&
    r3.toLowerCase() === "s"
  ) {
    return "Felicidades, has respondido bien.";
  }

  return "Lamentablemente, respondiste mal.";
}

let array = getQuestions();

let response = checkResponses(array[0], array[1], array[2]);

console.log(response);
