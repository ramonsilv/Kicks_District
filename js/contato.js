// Página de contato: validação do formulário.
// Enquanto "enderecoDeEnvio" estiver vazio, o formulário só valida e avisa isso.

// Quando tiver um serviço de formulário (ex.: Formspree), cole o endereço dele aqui:
const enderecoDeEnvio = "";

const formulario = document.querySelector("#formulario-contato");
const botaoEnviar = document.querySelector("#botao-enviar");
const mensagemStatus = document.querySelector("#mensagem-status");

// Confere um campo. Devolve true se estiver certo e false se tiver erro.
function validarCampo(campo) {
  const valor = campo.value.trim();
  let textoDoErro = "";

  if (valor === "") {
    textoDoErro = "Preencha este campo.";
  } else if (campo.name === "email" && !/^\S+@\S+\.\S+$/.test(valor)) {
    textoDoErro = "Digite um e-mail válido, como nome@site.com.";
  } else if (campo.name === "mensagem" && valor.length < 10) {
    textoDoErro = "Escreva pelo menos 10 caracteres.";
  }

  // cada campo tem um parágrafo de erro com id "erro-" + o name do campo
  document.querySelector("#erro-" + campo.name).textContent = textoDoErro;
  campo.setAttribute("aria-invalid", textoDoErro !== "");
  return textoDoErro === "";
}

const camposDoFormulario = formulario.querySelectorAll("input, textarea");

camposDoFormulario.forEach(function (campo) {
  campo.addEventListener("blur", function () {
    validarCampo(campo);
  });
});

formulario.addEventListener("submit", async function (evento) {
  evento.preventDefault(); // impede a página de recarregar

  let primeiroCampoComErro = null;
  camposDoFormulario.forEach(function (campo) {
    const campoEstaCerto = validarCampo(campo);
    if (!campoEstaCerto && !primeiroCampoComErro) {
      primeiroCampoComErro = campo;
    }
  });

  if (primeiroCampoComErro) {
    mensagemStatus.textContent = "Corrija os campos marcados antes de enviar.";
    primeiroCampoComErro.focus();
    return;
  }

  if (enderecoDeEnvio === "") {
    mensagemStatus.textContent = "Dados validados, mas o envio ainda não está conectado a nenhum serviço. Nenhuma mensagem foi enviada.";
    return;
  }

  botaoEnviar.disabled = true; // evita clicar duas vezes
  mensagemStatus.textContent = "Enviando...";
  try {
    const resposta = await fetch(enderecoDeEnvio, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(formulario)))
    });
    if (!resposta.ok) throw new Error("Falha no envio");
    mensagemStatus.textContent = "Mensagem enviada. Obrigado pelo contato!";
    formulario.reset();
  } catch (erro) {
    mensagemStatus.textContent = "Não foi possível enviar agora. Tente novamente mais tarde.";
  }
  botaoEnviar.disabled = false;
});
