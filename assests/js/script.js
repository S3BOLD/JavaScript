/*
Aula de JavaScript
Conceitos básicos
*/




//alert('Texto Externo');

// Variáveis
/*
    -Tipagem Dinâmica
    -Não precisa declarar o tipo da variável
    -Usa-se var, let ou const
    Let = variável de escopo local
    Var = variável de escopo global
    Const = variável que não pode ser alterada 
*/
let nome = 'Vinicius'; // String
let nome1 = "Vinicius"; // String
let nome2 = `Vinicius ${nome}`; // String

let opcao = true; // Boolean
let peso =75.5; // float
let idade = 22; // int

let idades = [42, 36, 16, 28 , 18]; // Array
console.log(idades[0]);
console.log(idades[1]);
console.log(idades[2]);
console.log(idades[3]);
console.log(idades[4]);
console.log(idades[5]); // undefined
idades[99] = 'ultimo'; // adiciona o valor na posição 99
console.log(idades);
let valores = [10, 'Vinicius', 5.5,true]; // Array
console.log(valores);


// Objetos do HTML
let objeto = document.querySelector('h1'); // Objeto
console.log(objeto.textContent);

objeto.textContent = 'novo texto'; // altera o conteúdo do h1

// funções
function soma(n1, n2){
    console.log(`Soma: ${n1 + n2}`);
}

soma(8, 10);
soma(5, 15);
soma();


let valor1=prompt('Digite um valor1:');
let valor2=prompt('Digite um valor2:');
if(valor1 > valor2){
    console.log('Valor 1 é maior que Valor 2');
}else if(valor1 < valor2){
    console.log('Valor 2 é maior que Valor 1');
}


//for
for(i=0; i<=10; i++){
    console.log(i);
}

//while
i=0;
while(i<=10){
    console.log(i);
    i++;
}

//do while
i=0;
do{
    console.log(i);
    i++;
}while(i<=10);


