// Seleciona os elementos do HTML
const btn = document.querySelector("button");
const filmeInput = document.getElementById("Filme");
const duracaoInput = document.getElementById("Duração");

// Adiciona o evento de clique no botão
btn.addEventListener("click", () => {
  const titulo = filmeInput.value;
  const duracao = Number(duracaoInput.value);

  if (titulo === "" || isNaN(duracao) || duracao <= 0) {
    alert("Por favor, preencha o título e a duração corretamente!");
    return;
  }

  // Cálculo de horas e minutos
  const horas = Math.floor(duracao / 60);
  const minutos = duracao % 60;

  // Exibição dos resultados
  const resultado = document.createElement("p");
  resultado.innerHTML = `<strong>${titulo}</strong><br>${horas} hora(s) e ${minutos} minuto(s)`;

  // Remove resultados anteriores e exibe o novo
  const antigos = document.querySelectorAll("p");
  antigos.forEach(p => p.remove());
  document.body.appendChild(resultado);
});
