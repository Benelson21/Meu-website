function exibirFeedbacks() {
  const container = document.getElementById("exibirFeedback");
  const feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];

  if (feedbacks.length === 0) {
    container.textContent = "Nenhum feedback recebido ainda.";
    return;
  }

  const ul = document.createElement("ul");
  ul.style.listStyle = "none";
  ul.style.padding = "0";

  feedbacks.forEach(fb => {
    const li = document.createElement("li");

    // Estilo do retângulo mantendo a identidade visual da página
    li.style.backgroundColor = "#ffffff"; // fundo branco (neutro e limpo)
    li.style.border = "1px solid #ddd";   // borda leve para destacar
    li.style.borderRadius = "6px";        // cantos arredondados
    li.style.padding = "12px";            // espaçamento interno
    li.style.marginBottom = "10px";       // espaço entre os comentários
    li.style.color = "#333";              // texto escuro para boa leitura
    li.style.fontFamily = "Arial, sans-serif"; // fonte padrão da web
    li.style.boxShadow = "0 2px 4px rgba(0,0,0,0.05)"; // sombra sutil

    li.innerHTML = `💬 ${fb}`;
    ul.appendChild(li);
  });

  container.innerHTML = "";
  container.appendChild(ul);
}

window.onload = exibirFeedbacks;
