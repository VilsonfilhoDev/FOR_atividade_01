let mp = parseInt(prompt("insira um nome"));
let fim = parseInt(prompt("Digite um unmero final"));
let soma = 0;
for (let i = mp; i <= fim; i++) {
    if (i % 11 == 0) {
        soma += i;

    }
}
alert(`a soma dos multiplos de onze é:\n ${soma}`)