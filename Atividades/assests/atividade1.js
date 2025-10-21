/* 
4. Elabore um script que leia dois números e imprima em uma tabela (gerada dinamicamente)
o resultado das operações aritméticas soma, produto, divisão e resto da divisão (%) entre esses
números.
*/


const btn = document.querySelector('#btnCalcular');
const tabela = document.querySelector('#tabela tbody');

btn.addEventListener('click', () => {
    let num1 = Number(document.querySelector('#num1').value);
    let num2 = Number(document.querySelector('#num2').value);

    if (!num1 || !num2 || num2 === 0) {
        alert("Valore invalidos");
        return;
    }

    let soma = num1 + num2;
    let multiplica = num1 * num2;
    let divide = num1 / num2;
    let resto = num1 % num2;


    // Cria uma nova linha 
    const novaLinha = document.createElement('tr');
    novaLinha.innerHTML = `
        <td>Soma</td>
        <td>${soma}</td>

    `;


    tabela.appendChild(novaLinha);

    const linhaMultiplicacao = document.createElement('tr');
    linhaMultiplicacao.innerHTML = `
        <td>Multiplicação</td>
        <td>${multiplica}</td>
    `;
    tabela.appendChild(linhaMultiplicacao);

    const linhaDivisao = document.createElement('tr');
    linhaDivisao.innerHTML = `
        <td>Divisão</td>
        <td>${divide}</td>
    `;
    tabela.appendChild(linhaDivisao);

    const linhaResto = document.createElement('tr');
    linhaResto.innerHTML = `
        <td>Resto da Divisão</td>
        <td>${resto}</td>
    `;
    tabela.appendChild(linhaResto);

});






