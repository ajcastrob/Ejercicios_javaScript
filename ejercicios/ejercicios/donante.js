function questions() {
  let continuar = true;
  let question1;
  while (continuar === true) {
    question1 = prompt("¿Tienes un tatuaje? (s/n) ");
    if (
      question1.toLocaleLowerCase() === "s" ||
      question1.toLocaleLowerCase() === "n"
    ) {
      continuar = false;
    }
  }
  return question1;
}

function questions2() {
  let continuar = true;
  let question;
  while (continuar === true) {
    question = prompt("¿Has tenido hepatitis recientemente? (s/n) ");
    if (
      question.toLocaleLowerCase() === "s" ||
      question.toLocaleLowerCase() === "n"
    ) {
      continuar = false;
    }
  }
  return question;
}

function questions3() {
  let continuar = true;
  let question;
  while (continuar === true) {
    question = prompt("¿Has tenido anemia recientemente? (s/n) ");
    if (
      question.toLocaleLowerCase() === "s" ||
      question.toLocaleLowerCase() === "n"
    ) {
      continuar = false;
    }
  }
  return question;
}

function getMessage(response1, response2, response3) {
  if (response1 === "s" && response2 === "s" && response3 === "s") {
    return `¡Puedes donar sangre!`;
  }
  return `Lamentablemente, no puedes donar sangre.`;
}

let response1 = questions();
let response2 = questions2();
let response3 = questions3();
let message = getMessage(response1, response2, response3);
console.log(message);
