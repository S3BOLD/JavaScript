// Seleciona os elementos
const btn = document.getElementById("Promoção");
const veiculoInput = document.getElementById("veiculo");
const precoInput = document.getElementById("preço");

// Adiciona evento de clique
btn.addEventListener("click", () => {
  const veiculo = veiculoInput.value;
  const preco = Number(precoInput.value);

  if (veiculo === "" || isNaN(preco) || preco <= 0) {
    alert("Por favor, informe o modelo e o preço corretamente!");
    return;
  }

  // Calcula a entrada (50%) e as 12 parcelas do saldo
  const entrada = preco * 0.5;
  const parcela = (preco - entrada) / 12;

  // Remove resultados anteriores
  const antigos = document.querySelectorAll("p");
  antigos.forEach(p => p.remove());

  // Cria e exibe os resultados formatados
  const resultado = document.createElement("p");
  resultado.innerHTML = `
    <strong>Promoção:</strong> ${veiculo}<br>
    Entrada de R$: ${entrada.toFixed(2)}<br>
    + 12x de R$: ${parcela.toFixed(2)}
  `;

  document.body.appendChild(resultado);
});
