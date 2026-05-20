let nubefr = parseInt(prompt('digite seu numero'))
let bumberf = parseInt(prompt('digite o ultimo numero'))
let impar = 0;
let left = 0;
for (let inicio = nubefr; inicio <= bumberf; inicio++) {
    if (inicio % 2 !== 0){
        impar++ 
        
    }else{
        left++
    }
}
alert(`impares:${impar}\n pares:${left}`)
