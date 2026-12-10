# Grão & Afeto

Site comercial de uma cafeteria **fictícia**, criado pela AMSAF para apresentar o serviço de site comercial. Site estático, sem dependências.

## Comandos

Requer Node 20 ou mais recente.

| Comando | O que faz |
|---|---|
| `npm run dev` | Monta e serve em `http://localhost:4176`, refazendo a cada alteração |
| `npm run build` | Gera `dist/` e confere os links internos |
| `npm run preview` | Monta e serve sem observar alterações |
| `npm run fotos` | Reprocessa as fotografias (instala o sharp apenas para isso) |

## Páginas

| Endereço | Página |
|---|---|
| `/` | Início |
| `/cardapio/` | Cardápio. `/cardapio/#cafes` leva à categoria, e `/cardapio/#cappuccino` abre o produto |
| `/cafeteria/` | Nossa cafeteria |
| `/visite/` | Horários, localização e contato simulado |
| `/creditos/` | Créditos e licenças |

## Estrutura

- `src/data/cardapio.mjs`: produtos, preços, pares e momentos
- `src/data/casa.mjs`: horários, endereço e contatos fictícios
- `src/data/fotos.mjs`: origem, autoria e recorte de cada fotografia
- `src/lib/html.mjs`: estrutura comum e componente de imagem
- `src/pages/`: uma página por arquivo
- `public/`: CSS, JavaScript, fontes, imagens e cabeçalhos HTTP
- `scripts/`: montagem, servidor local e processamento de imagens

## Direção de arte

O nome da marca é o conceito: duas metades que se encontram.

- **A dobra:** a curva em S do grão de café divide fotos e campos de cor em todas as páginas.
- **O &:** junta. Na abertura, combina um momento e um pedido; no cardápio, monta pares; na cafeteria, é a alça entre as duas metades.
- **Cor:** creme, terracota, verde-mata e trigo ocupam seções inteiras, e não detalhes.
- **Tipografia:** Calistoga, com jeito de letreiro pintado, e Alegreya Sans.

Com `prefers-reduced-motion`, as trocas são imediatas.

## Publicação no Cloudflare Pages

No ar em <https://grao.amsaf.com.br>. Cada envio para a `main` publica uma nova versão.

| Configuração | Valor |
|---|---|
| Repositório | `AMSDAF/amsaf-demo-grao` |
| Framework preset | None |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Versão do Node | 22 (definida em `.node-version`) |
| Domínio personalizado | `grao.amsaf.com.br` |

- A variável opcional `SITE_URL` troca o endereço usado nas URLs canônicas. O padrão é `https://grao.amsaf.com.br`.
- `public/_headers` aplica `X-Robots-Tag: noindex, nofollow`, e cada página declara o mesmo em `<meta name="robots">`.
- O `robots.txt` libera o rastreamento de propósito: se bloqueasse o acesso, os buscadores não leriam o `noindex`.

## Privacidade

A conversa da página Visite é simulada: nada é enviado nem guardado. O código não usa cookies, analytics nem recursos de terceiros. Se o Cloudflare inserir o script do Web Analytics, a CSP de `public/_headers` o bloqueia.

## Créditos e licenças

Fotografias do Unsplash e fontes sob a SIL Open Font License 1.1. Lista completa em [CREDITS.md](CREDITS.md).
