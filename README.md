# Kicks District

Site feito só com HTML, CSS e JavaScript, sem framework e sem instalar nada.

## Como abrir
Dê dois cliques no `index.html`. Se algo estranho acontecer, rode `python -m http.server 8000` dentro da pasta e abra `http://localhost:8000`.

## Onde mexer
| Quero... | Arquivo |
|---|---|
| Trocar cores ou altura do cabeçalho | `css/style.css`, bloco `:root` no começo |
| Adicionar um produto | `produtos.html`: copie um `<li class="cartao-produto">` inteiro e troque os textos e a imagem. Se quiser na home, copie também no `index.html` |
| Trocar os banners do carrossel | `index.html` (as 3 tags `<img>` dentro de `.carrossel-faixa`) e uma `<button class="bolinha">` a mais ou a menos |
| Mudar o tempo do carrossel | `js/main.js`, o número `6000` (milissegundos) |
| Ativar o envio do formulário | `js/contato.js`, variável `enderecoDeEnvio` |
| Preencher e-mail, WhatsApp e redes | `contato.html`, trechos `[Preencher]` |

## Pastas
- `css/style.css`: todo o visual
- `js/main.js`: menu, carrossel e ano do rodapé (todas as páginas)
- `js/produtos.js`: busca, filtro, ordenação e janela de detalhes
- `js/contato.js`: validação do formulário
- `assets/img/logo`, `assets/img/banners`, `assets/img/produtos`, `assets/favicon`

## Limitações
- O formulário valida, mas **não envia** nada até você configurar `enderecoDeEnvio`.
- Os produtos não têm preço nem estoque (não foram informados), então não há filtro de preço.
- A logo é branca, então o site precisa de fundo escuro.
- Não foram usados: `carrosel-01.svg` ("Drop 01 / Nova coleção"), `carrossel-04.svg` ("Limited Drop") e o arquivo `_avif`.
