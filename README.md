# Site da Vinga

Site de vendas da Vinga: páginas por ramo, montador de plano com preço na hora, calculadoras, guias, ajuda e pedido de teste. Feito em HTML, CSS e JavaScript, sem biblioteca nenhuma. Os desenhos também são código.

Endereço: https://divinadigital.github.io/erp-valen-site/

## Antes de divulgar

Tudo fica em [`dados/site.json`](dados/site.json). Edite pelo próprio GitHub (ícone de lápis) e salve: em cerca de um minuto o site novo está no ar.

| Campo | O que colocar | Enquanto estiver vazio |
| --- | --- | --- |
| `whatsapp` | Só números, com 55 e DDD: `5519900000000` | Aparece o número de exemplo, e o pedido não abre o WhatsApp |
| `painel` | Endereço do painel SaaS, sem barra no fim | O pedido vira um texto para copiar, e nada é enviado |
| `email` | E-mail de contato | Não aparece |
| `entrar` | Endereço em que os clientes entram no sistema | O botão Entrar não aparece |
| `empresa` | Razão social, CNPJ, endereço e e-mail para assuntos de dados | Privacidade e Termos dizem que ainda não foi informado |
| `aparecer_no_google` | `true` quando o site estiver pronto para o público | O site pede para os buscadores não mostrarem |

Para os pedidos chegarem ao painel, libere o endereço do site lá, em `config/saas.php`:

```php
define('SAAS_SITE_ORIGENS', 'https://divinadigital.github.io');
```

Os textos de Privacidade e Termos são um ponto de partida. Peça para um advogado revisar antes de vender.

## Preços e módulos

Estão em [`dados/planos.json`](dados/planos.json), que é uma cópia do arquivo `config/planos.json` do sistema. Mude lá e traga a cópia, para o painel e o site mostrarem o mesmo valor:

```bash
bash scripts/planos-para-o-site.sh ../erp-valen-site
```

Módulo que ainda não pode ser vendido fica em `modulos_em_espera`, no [`dados/site.json`](dados/site.json). Hoje é o de aplicativos de entrega, que espera a aprovação do iFood.

## Mexer no site

Precisa do Node 20.11 ou mais novo.

```bash
node construir.mjs --servir
```

Abre em http://localhost:4173 e refaz a página quando você salva um arquivo.

| Pasta | O que tem |
| --- | --- |
| `paginas/` | O texto de cada página |
| `moldura.mjs` | Cabeçalho, menu, chamada final e rodapé |
| `arte.mjs` | Os papéis desenhados: cupom, recibo, caderno, nota, boletim |
| `estatico/` | Estilo, movimento e fotos do sistema |
| `dados/` | Contato, endereço e preços |
| `testes/` | Conferência automática |

Para criar um guia, acrescente um item na lista `TEXTOS` de `paginas/guias.mjs`. A geração para e avisa se algum link apontar para uma página que não existe.

## Conferir

```bash
node testes/site.e2e.mjs
```

Abre o site num Chrome sem janela e confere as 25 páginas em cinco larguras de tela, os preços de cada ramo, as sete calculadoras, o pedido (com e sem painel), a busca da ajuda, o teclado, o modo de movimento reduzido e o site sem JavaScript.

`node testes/capa.mjs` refaz a imagem que aparece quando alguém compartilha o link.
