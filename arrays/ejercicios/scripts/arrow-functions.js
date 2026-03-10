//Definición de función como Arrow Function
const saludo = () => {
  return `Hola, qué tal estás`;
};
console.log(saludo());

//Return implícito, sin llaves.
const saludo2 = () => `Hola, qué tal estás`;
console.log(saludo2());

//Con parámetros
const saludo3 = (nombre) => `Hola, qué estás ${nombre}`;

console.log(saludo3("José"));

//Con varios parámetros
const saludo4 = (nombre, apellido) => {
  return `Hola, qué tal estás ${nombre} ${apellido}.`;
};

console.log(saludo4("José", "Castro"));

//Con varios parámetros en una sola línea

const saludo5 = (nombre, apellido) => `Hola, qué estás ${nombre} ${apellido}`;
console.log(saludo5("Mario", "García"));

//Con un único parámetro se puede obviar incluso el paréntesis.
const saludo6 = (nombre) => `Hola, qué tal estás ${nombre}`;

console.log(saludo6("María"));
