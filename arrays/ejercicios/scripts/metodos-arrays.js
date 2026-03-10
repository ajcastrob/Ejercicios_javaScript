const letters = ["A", "B", "C"];

letters.push("Y", "Z");
console.log(letters);

letters.splice(2, 0, ".");
console.log(letters);

let letraEliminada = letters.pop();
console.log(letters);

console.log(letraEliminada);

let letraAlPrincipio = letters.shift();
console.log(letters);

console.log(letraAlPrincipio);
