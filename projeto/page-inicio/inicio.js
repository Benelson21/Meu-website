




 function mostrarMensagem() {
    const paragrafo = document.getElementById("mensagem");
    paragrafo.innerText = "Instagran-beneilson Rodrigues \n Discord- \n GitHub-";
    paragrafo.style.fontSize = "29px"; // font opcional
    paragrafo.style.color = "white"; // cor opcional
    paragrafo.style.fontStyle = "italic"; // estilo opcional
  }

   function mostrarObjetivo() {
    const paragrafo = document.getElementById("mensagem");
    paragrafo.innerText = "Mostrar minhas experiências com a tecnologia, e contar um pouco sobre minha história, e, um pouco obre pessoas do meio tecnologico que mim trazem inspiração. aproveite a experiência e se possível deixe seu feedback.";
    paragrafo.style.color = "white"; // cor opcional
    paragrafo.style.fontSize = "29px"; // font opcional
    paragrafo.style.fontStyle = "italic"; // estilo opcional
  }

   function mostrarDev() {
    const paragrafo = document.getElementById("mensagem");
    paragrafo.innerText = "Site pensado e desenvolvido por Beneilson Rodrigues, aqui eu conto um pouco sobre mim, e, como a tecnologia melhora nossa vida, e como podemos melhorar a vida das pessoas atrvés dela.";
    paragrafo.style.color = "white"; // cor opcional
    paragrafo.style.fontSize = "29px"; // font opcional
    paragrafo.style.fontStyle = "italic"; // estilo opcional
    
  }

function irParaPagina() {
  const nome = document.getElementById("nomeUsuario").value;

  if (nome.trim() !== "") {
    // Redireciona para outra página (por exemplo, page1.html)
    window.location.href = `../page1/page1.html?nome=${encodeURIComponent(nome)}`;
  } else {
    alert("Por favor, digite seu nome antes de continuar.");
  }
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
    saudacao.textContent = `Seja bem vindo ${nome}!`;
    divCard.appendChild(saudacao)
  }
})
