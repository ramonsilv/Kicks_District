// Página de produtos: busca, filtro por categoria, ordenação e janela de detalhes.
// Os produtos ficam escritos direto no produtos.html. O JavaScript só esconde,
// mostra e reordena os cartões que já existem.

const campoBusca = document.querySelector("#campo-busca");
const filtroCategoria = document.querySelector("#filtro-categoria");
const ordenacao = document.querySelector("#ordenacao");
const botaoLimpar = document.querySelector("#botao-limpar");
const listaProdutos = document.querySelector("#lista-produtos");
const avisoVazio = document.querySelector("#aviso-vazio");
const botaoLimparVazio = document.querySelector("#botao-limpar-vazio");
const contador = document.querySelector("#contador-produtos");

// Tira acentos e deixa tudo minúsculo, assim "classicos" encontra "Clássicos"
function simplificarTexto(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function atualizarLista() {
  const textoBuscado = simplificarTexto(campoBusca.value.trim());
  const cartoes = Array.from(listaProdutos.querySelectorAll(".cartao-produto"));
  let quantidadeVisivel = 0;

  // 1) esconde ou mostra cada cartão
  cartoes.forEach(function (cartao) {
    const nome = cartao.querySelector(".nome-produto").textContent;
    const categoria = cartao.dataset.categoria;

    const combinaComBusca = simplificarTexto(nome + " " + categoria).includes(textoBuscado);
    const combinaComCategoria = filtroCategoria.value === "" || filtroCategoria.value === categoria;

    if (combinaComBusca && combinaComCategoria) {
      cartao.classList.remove("escondido");
      quantidadeVisivel++;
    } else {
      cartao.classList.add("escondido");
    }
  });

  // 2) reorganiza: A-Z pelo nome, ou a ordem original (data-ordem do HTML)
  cartoes.sort(function (a, b) {
    if (ordenacao.value === "az") {
      const nomeA = a.querySelector(".nome-produto").textContent;
      const nomeB = b.querySelector(".nome-produto").textContent;
      return nomeA.localeCompare(nomeB, "pt-BR");
    }
    return a.dataset.ordem - b.dataset.ordem;
  });
  cartoes.forEach(function (cartao) {
    listaProdutos.appendChild(cartao); // appendChild de um item que já existe só muda ele de lugar
  });

  // 3) avisos
  avisoVazio.hidden = quantidadeVisivel > 0;
  contador.textContent = quantidadeVisivel + (quantidadeVisivel === 1 ? " modelo" : " modelos");
}

function limparFiltros() {
  campoBusca.value = "";
  filtroCategoria.value = "";
  ordenacao.value = "original";
  atualizarLista();
  campoBusca.focus();
}

campoBusca.addEventListener("input", atualizarLista);
filtroCategoria.addEventListener("change", atualizarLista);
ordenacao.addEventListener("change", atualizarLista);
botaoLimpar.addEventListener("click", limparFiltros);
botaoLimparVazio.addEventListener("click", limparFiltros);

// ----- Janela de detalhes -----
// Usamos a tag <dialog>: o navegador já cuida do Esc, do foco e de devolver o foco ao botão.
const janelaDetalhes = document.querySelector("#janela-detalhes");

listaProdutos.addEventListener("click", function (evento) {
  const botao = evento.target.closest(".botao-detalhes");
  if (!botao) return; // clicou em outra coisa, ignora

  const cartao = botao.closest(".cartao-produto");
  const imagem = cartao.querySelector("img");

  document.querySelector("#detalhe-imagem").src = imagem.src;
  document.querySelector("#detalhe-imagem").alt = imagem.alt;
  document.querySelector("#detalhe-categoria").textContent = cartao.dataset.categoria;
  document.querySelector("#detalhe-nome").textContent = cartao.querySelector(".nome-produto").textContent;
  document.querySelector("#detalhe-descricao").textContent = cartao.querySelector(".descricao-produto").textContent;

  janelaDetalhes.showModal();
});

// clicar fora da janela (no fundo escuro) também fecha
janelaDetalhes.addEventListener("click", function (evento) {
  if (evento.target === janelaDetalhes) janelaDetalhes.close();
});

// ----- Vindo da página inicial com ?categoria=Corrida na URL -----
const categoriaDaUrl = new URLSearchParams(window.location.search).get("categoria");
if (categoriaDaUrl) {
  filtroCategoria.value = categoriaDaUrl;
}

atualizarLista();
