



window.capturarFeedback=function() {
  const inputFeedback = document.getElementById('input-feedback');
  const feedback = inputFeedback.value;
  const divFeedback = document.getElementById('receber-feedback');
 
  divFeedback.innerHTML += `<p>${feedback}</p>;`
  inputFeedback.value = '';
  alert('Feedback enviado com sucesso!')  
}




document.addEventListener("DOMContentLoaded",function () {
  //captura a url
  const parametros = new URLSearchParams(window.location.search);
  const nome = parametros.get("nome");

  //seleciona a div com o id card
  const divCard = document.getElementById("card");
  
  //verifica se a div card existe.
  if (nome && divCard) {
    const saudacao = document.createElement("h2");
    saudacao.textContent = `Seja bem vindo ${nome}!\n Aproveite a Experiência`;
    saudacao.classList.add("mensagem-estilo"); // aplica a classe
    divCard.appendChild(saudacao)
  }
});



function salvarFeedback() {
  const input = document.getElementById("feedback-input");
  const feedback = input.value.trim();

  // Verifica se o campo está vazio
  if (feedback === "") {
    alert("⚠️ Por favor, escreva um comentário antes de enviar.");
    return;
  }

  // Salva o comentário no localStorage
  let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];
  feedbacks.push(feedback);
  localStorage.setItem("feedbacks", JSON.stringify(feedbacks));

  // Limpa o campo após salvar
  input.value = "";

  alert("✅ Feedback enviado com sucesso!");
}



