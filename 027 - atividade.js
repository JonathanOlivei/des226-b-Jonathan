let entrada = require("prompt-sync")();

let numero = entrada("Digite um numero inicial: ");

let numero2 = entrada("Digite um numero final: ");

do {
  console.log("__________________________________");

  console.log(`ESSA É A TABUADA DO ${numero}`);

  console.log("__________________________________");

  for (let i = 0; i <= 10; i++) {
    console.log(`${numero} X ${i} = ${numero * i}`);
  }
  numero++;
} while (numero <= numero2);
