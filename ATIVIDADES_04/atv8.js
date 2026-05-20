
let numTabuada = parseInt(prompt("Montar a tabuada de:"));
let inicio = parseInt(prompt("Começar por:"));
let fim = parseInt(prompt("Terminar em:"));


if (fim < inicio) {
    alert("Erro: O valor final não pode ser menor que o valor inicial.");
    console.log("Erro: O valor final não pode ser menor que o valor inicial.");
} else {
    console.log(`Montar a tabuada de: ${numTabuada}`);
    console.log(`Começar por: ${inicio}`);
    console.log(`Terminar em: ${fim}`);

    console.log(`\nVou montar a tabuada de ${numTabuada} começando em ${inicio} e terminando em ${fim}:`);


    for (let i = inicio; i <= fim; i++) {
        let resultado = numTabuada * i;
        console.log(`${numTabuada} X ${i} = ${resultado}`);
    }
}