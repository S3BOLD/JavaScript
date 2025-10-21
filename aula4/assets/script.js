//a) Selecionar o elemento <h1> e alterar texto
let titulo = document.getElementById('titulo');
titulo.innerText = "Bem vindo ao meu site";
 
//b)Selecionar elemetos com classe texto e alterar cores
let texto = document.getElementsByClassName('texto');
texto[0].style.color = "blue";
texto[1].style.backgroundColor = "green";
texto[1].style.color = "yellow";
 
//c) Selecionar o primeiro paragrafo e alterar texto
let primeiroTexto = document.querySelector('.texto');
primeiroTexto.innerText = "Este é um novo texto";
 
//d) Selecionar todos os paragrafos e mostra qtde.
let todosParagrafos = document.querySelectorAll('p');
console.log(`Existem ${todosParagrafos.length} parágrafos por pagina`);
 
//e1) Criando um novo elemento <p>
let novoParagrafo = document.createElement('p');
novoParagrafo.innerText = 'Este é um novo paragrafo';
 
//e2) Adicionando o novo paragrafo ao elemento <div>
let novaDiv = document.getElementById('novaDiv');
novaDiv.appendChild(novoParagrafo);

//f) Alterar atributo <a href>
let link = document.getElementById('link');
link.setAttribute('href', 'https://www.uol.com.br');
console.log(link.getAttribute('href'));

let paragrafo = document.getElementById('paragrafoNovo');
paragrafo.classList.add('destaque');
paragrafo.classList.remove('destaque');

