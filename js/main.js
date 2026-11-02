// Código que roda em todas as páginas: menu do celular, ano do rodapé,
// imagens com erro e o carrossel da página inicial.

// ----- Menu do celular -----
const botaoMenu = document.querySelector("#botao-menu");
const menuNavegacao = document.querySelector("#menu-navegacao");

botaoMenu.addEventListener("click", function () {
  // toggle liga a classe "aberto" se não tiver, e desliga se já tiver
  const menuAberto = menuNavegacao.classList.toggle("aberto");
  botaoMenu.setAttribute("aria-expanded", menuAberto);
});

// ----- Ano do rodapé -----
document.querySelector("#ano-atual").textContent = new Date().getFullYear();

// ----- Se uma imagem não carregar, marcamos ela para aparecer o texto alternativo -----
document.querySelectorAll("img").forEach(function (imagem) {
  imagem.addEventListener("error", function () {
    imagem.classList.add("imagem-quebrada");
  });
});

// ----- Carrossel (só existe na página inicial) -----
const carrossel = document.querySelector("#carrossel");

if (carrossel) {
  const faixaDeSlides = carrossel.querySelector(".carrossel-faixa");
  const bolinhas = carrossel.querySelectorAll(".bolinha");
  const totalDeSlides = bolinhas.length;
  let slideAtual = 0;
  let relogioAutomatico = null;

  function mostrarSlide(numero) {
    // o "% total" faz o carrossel dar a volta: depois do último vem o primeiro
    slideAtual = (numero + totalDeSlides) % totalDeSlides;
    faixaDeSlides.style.transform = "translateX(-" + slideAtual * 100 + "%)";

    bolinhas.forEach(function (bolinha, posicao) {
      bolinha.classList.toggle("ativa", posicao === slideAtual);
      bolinha.setAttribute("aria-current", posicao === slideAtual);
    });
  }

  function pararTrocaAutomatica() {
    clearInterval(relogioAutomatico);
  }

  carrossel.querySelector("#seta-anterior").addEventListener("click", function () {
    pararTrocaAutomatica();
    mostrarSlide(slideAtual - 1);
  });

  carrossel.querySelector("#seta-proxima").addEventListener("click", function () {
    pararTrocaAutomatica();
    mostrarSlide(slideAtual + 1);
  });

  bolinhas.forEach(function (bolinha, posicao) {
    bolinha.addEventListener("click", function () {
      pararTrocaAutomatica();
      mostrarSlide(posicao);
    });
  });

  // Troca sozinho a cada 6 segundos, mas para quando o mouse passa por cima
  // (e nem começa se a pessoa pediu menos movimento no sistema).
  const prefereMenosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefereMenosMovimento && totalDeSlides > 1) {
    relogioAutomatico = setInterval(function () {
      mostrarSlide(slideAtual + 1);
    }, 6000);
  }
  carrossel.addEventListener("mouseenter", pararTrocaAutomatica);

  mostrarSlide(0);
}
