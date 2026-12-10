# reposicionar-home-nexa

**Status:** aprovada com ajustes em 10/12/2026 e implementada na branch `reposicionar-home-nexa`, em revisão local.
**Data da análise:** 10/12/2026

## Decisões aprovadas

- WhatsApp comercial: `5522988353084`. Domínio: `https://www.agencianexadigital.com/`.
- Texto usa "Nexa Digital"; a grafia da arte do logo não muda.
- Fita interativa completa, com entrada curta e repouso (sem botão de pausa).
- **Refinamento de 10/12/2026:** no celular o banner passa a ser título, fita, texto e botões. Isso substitui o critério anterior de botão principal inteiro na primeira tela. Os dois exemplos de serviço ganham uma animação que acontece uma vez. A composição do computador e a seção da Carolina não mudam.
- Crédito do projeto: "Carolina Nogueira · Psicóloga".
- Sem área geográfica, preços ou itens de manutenção enquanto estiverem em aberto.
- A pasta `vanilla/` fica como está. Redirecionar o domínio antigo é outra decisão.
**Objetivo:** a home passa a vender só duas coisas (landing page e Perfil da Empresa no Google), com um único caminho comercial: o WhatsApp.

Base analisada: o código deste repositório, o site publicado em https://www.agencianexadigital.com/, a NOP (home e `/projetos/`, em computador e em tela de celular emulada) e https://psicarolnogueira.com.br/. O repositório não tem arquivo de instruções (README, CLAUDE.md, AGENTS.md) nem estrutura de especificações, por isso este é um documento único.

---

## 1. Inventário

Hoje a home é montada em `src/app/page.tsx` (Next 14, App Router, Tailwind e CSS em `src/app/globals.css`). O `layout.tsx` ainda acrescenta preloader, barra de progresso, efeito de luz, menu e botão flutuante.

| Item atual | Decisão | O que muda |
|---|---|---|
| Logo, paleta escura com azul, fonte Plus Jakarta Sans, estilos de botão | **Manter** | Identidade da Nexa. |
| `getWhatsAppUrl` e `src/lib/constants.ts` | **Manter e ampliar** | Passam a concentrar domínio, telefone e mensagens. |
| Menu (`Header.tsx`): Método, Simulador, Calculadora ROI, Planos, FAQ, "Falar agora" | **Reescrever** | Serviços, Projeto e o botão de orçamento. |
| Abertura (`Hero.tsx`): pergunta sobre "um único celular", painel "Central ao vivo", "3x", "24h", "0 multa", avisos de lead e venda | **Reescrever** | Título, texto e banner novos. Saem o painel e todos os números. Reaproveita a montagem do `canvas`. |
| Método (`MethodSection.tsx`): três etapas, nota "4,9 (284 avaliações)", "Score 98" | **Reescrever** | Vira "Serviços", com dois blocos. Reaproveita as molduras de navegador e de mapa. Saem notas, pontuações e a etapa de multiatendimento. |
| Frase de diagnóstico (`Manifesto.tsx`) | **Reescrever** | O efeito de leitura passa para o título de Serviços. |
| Simulador (`SimulatorSection.tsx`) | **Retirar** | Demonstra software de multiatendimento. |
| Calculadora de ROI (`RoiCalculator.tsx`) | **Retirar** | Projeta faturamento e cita R$ 127/mês. |
| Planos (`PlansSection.tsx`): quatro planos com preços e carrossel | **Retirar** | Preços e ofertas antigas. |
| FAQ (`FaqSection.tsx`) | **Retirar** | Todas as respostas são sobre a oferta antiga ou prazos não confirmados. |
| Faixa rolante (`Marquee.tsx`) | **Retirar** | Repete a oferta antiga. |
| Preloader, barra de progresso, luz que segue o mouse | **Retirar** | O preloader atrasa a primeira tela; os outros dois competem com o banner. |
| Convite final (`FinalCta.tsx`) | **Reescrever** | Texto e botão novos. |
| Rodapé (`Footer.tsx`) | **Reescrever** | Mantém o "NEXA" gigante e tira "Multiatendimento" e os links antigos. |
| Botão flutuante (`FloatingWhatsApp.tsx`) | **Manter e ajustar** | Mensagem nova; só aparece depois que o botão da abertura sai da tela. |
| Estilos em `globals.css` dos blocos retirados | **Retirar** | Evita CSS morto. |
| Pasta `vanilla/` (versão antiga do site, fora do build do Next) | **Decisão sua** | Ainda guarda o telefone e as ofertas antigas. Ver decisão 6. |

---

## 2. A home, na ordem de leitura

Os textos entre aspas ou em citação são os que proponho publicar.

### Menu

- Logo da Nexa (volta ao topo). O arquivo tem muita margem transparente e hoje aparece muito pequeno; a área do logo será ampliada.
- Links: **Serviços** · **Projeto**
- Botão: **Pedir orçamento pelo WhatsApp**
- No celular: logo e botão de menu. Os links e o link de orçamento ficam num painel de tela cheia (seção 3.5).

### Abertura

> *Nexa Digital · para pequenos e médios negócios*
>
> # Ajude seus clientes a encontrar sua empresa e pedir um orçamento.
>
> Criamos sua página e cuidamos do perfil da sua empresa no Google.
>
> **[ Pedir orçamento pelo WhatsApp ]**  [ Ver o que fazemos ]

- **Visual:** um cartão escuro de cantos arredondados que ocupa a primeira tela, com o banner interativo (seção 3).
- **Ações:** abrir o WhatsApp; ou descer até Serviços. No celular, a primeira tela mostra o título e a fita; uma rolagem curta traz o texto e os botões, ainda no mesmo cartão.

### Serviços

> ## Seu cliente procura, olha e chama.

#### Bloco 1

> ### Uma página para o seu serviço
>
> Apresenta o que você faz e facilita o pedido de orçamento. O nome disso é *landing page*. Criamos e fazemos a manutenção.
>
> **[ Pedir orçamento pelo WhatsApp ]**

- **Visual:** um celular desenhado com a página de um negócio fictício ("Ateliê Exemplo · reforma de móveis") e o selo **"Exemplo ilustrativo"**. O conteúdo desliza dentro da moldura, de **"1. Conhece o serviço"** até **"2. Encontra o botão"**, e um toque simulado aperta o botão de orçamento. O botão desenhado (verde) não é um link; o botão real da Nexa (azul) fica fora da demonstração.

#### Bloco 2

> ### Sua empresa no Google e no Maps
>
> Quem procura confere o horário, vê fotos, liga ou pede a rota. Criamos e gerimos o Perfil da Empresa no Google, também conhecido como Google Meu Negócio.
>
> **[ Pedir orçamento pelo WhatsApp ]**

- **Visual:** o marcador aparece no mapa, a ficha do mesmo negócio fictício se abre com horário, fotos e os botões **Ligar** e **Como chegar** (desenho, não são links), e a rota é traçada. Selo **"Exemplo ilustrativo"**. Legenda: "O cliente confere o horário, vê as fotos, liga ou pede a rota." Sem estrelas, notas ou avaliações.

No computador, desenho e texto ficam lado a lado, alternando o lado. No celular, título e texto, desenho e depois o botão.

### Projeto

> ## Um projeto que já está no ar
>
> **Carolina Nogueira · Psicóloga**
>
> Site profissional com apresentação, abordagem de trabalho, tratamentos e botão para agendar consulta pelo WhatsApp.
>
> **[ Ver o site ↗ ]**
>
> > “O resultado final ficou simplesmente maravilhoso e superou minhas expectativas.”
> >
> > Carolina Nogueira, psicóloga
>
> [ Ler depoimento completo ]

- **Visual:** captura real do site em moldura de navegador, com a captura de celular sobreposta (detalhes na seção 4).
- **Ações:** tocar na prévia ou em "Ver o site" abre https://psicarolnogueira.com.br/ em nova aba; "Ler depoimento completo" abre o texto no mesmo bloco.

### Convite final

> ## Vamos falar do seu negócio?
>
> Conte o que você faz e do que precisa: uma página, o perfil no Google ou os dois.
>
> **[ Pedir orçamento pelo WhatsApp ]**

- **Visual:** cartão com brilho azul. **Ação:** abrir o WhatsApp.

### Rodapé

> Landing pages e Perfil da Empresa no Google para pequenos e médios negócios.
>
> Serviços · Projeto · Pedir orçamento pelo WhatsApp
>
> © {ano} Nexa Digital · Voltar ao topo

Com "NEXA" em letras gigantes ao fundo, sem animação. A home não terá formulário.

### Mensagens prontas do WhatsApp

| De onde vem o clique | Mensagem |
|---|---|
| Menu, abertura, convite final, rodapé, botão flutuante | "Olá! Vim pelo site da Nexa e quero pedir um orçamento." |
| Bloco da página | "Olá! Vim pelo site da Nexa e quero um orçamento de uma página para o meu serviço." |
| Bloco do Google | "Olá! Vim pelo site da Nexa e quero um orçamento para o perfil da minha empresa no Google." |

---

## 3. Banner e interações

### 3.1 O que foi observado na NOP

Visto no navegador:

- Primeira tela: cartão escuro de cantos arredondados, título grande no alto, uma onda 3D de dezenas de placas finas no meio, texto e dois botões embaixo.
- Com o mouse sobre o cartão, as placas passam de cinza para azul e a onda muda de posição.
- No celular, o cartão tem a mesma onda; o título entra com um surgimento suave. Em 375×812, o botão principal aparece só no fim da primeira tela e o segundo fica cortado.
- Em `/projetos/`, passar o mouse num trabalho faz a captura da página rolar dentro do cartão.

Lido no código publicado pela NOP (explica o que não dá para medir por imagens paradas):

- A onda gira devagar sozinha, num ciclo de 28 s, e avança ou volta conforme a rolagem.
- O mouse inclina a onda em 3D, e o movimento lateral acelera o giro.
- Em celular e tablet **não há resposta ao toque**: entra uma imagem parada e depois um vídeo em loop.
- Com movimento reduzido, fica uma imagem parada.
- A animação para quando sai da tela.
- Nos cartões de projeto, uma faixa com o link sobe no mouse ou no foco; abaixo de 900 px ela fica sempre visível.

Não precisei de gravação. Não testei em aparelho físico: se no seu celular a NOP fizer algo diferente disso, me mande um vídeo curto.

### 3.2 Proposta para a Nexa: a "fita Nexa"

Tudo desta parte é proposta. A onda será desenhada por código nosso, sem copiar arquivos da NOP.

**Entrada e repouso.** Cartão azul-noite com uma fita ondulada de placas finas, com as pontas cortadas na diagonal como no símbolo do logo. Ao aparecer, ela gira uma vez por 3,2 s, acende no azul da marca e para em tons de azul-marinho e cinza. Não há giro contínuo nem giro ligado à rolagem. Uma dica pequena sobre a própria fita diz "Passe o mouse" (computador) ou "Arraste para os lados" (celular) e some após a primeira interação.

**O que responde:** só a fita. Título, texto e botões não se deslocam.

| O visitante | O que muda |
|---|---|
| **Computador:** move o mouse sobre o cartão | A fita inclina na direção do ponteiro (até 12° para os lados e 8° para cima e para baixo), cresce 4% e acende no azul da marca (`#0066FF` a `#38BDF8`) em cerca de 1 s. |
| **Computador:** move o mouse de um lado para outro | O giro acelera na mesma direção e depois desacelera. |
| **Computador:** tira o mouse | Volta suavemente à inclinação e às cores de repouso. |
| **Celular:** arrasta o dedo para os lados sobre a fita | A fita gira acompanhando o dedo, acende em azul e continua um pouco por inércia. |
| **Celular:** toca na fita | Acende em azul por cerca de 1 s. |
| **Celular:** arrasta o dedo para cima ou para baixo | A página rola normalmente. A fita nunca prende a rolagem. |
| **Teclado:** foca um botão da abertura | A fita acende em azul. |

**Layout no computador.** Título no alto à esquerda, fita ao centro, texto embaixo à esquerda e botões à direita.

**Layout no celular (até 899 px), nesta ordem:**

1. Cabeçalho com logo e menu.
2. Dentro do cartão: identificação da Nexa e título.
3. Fita larga, com altura de 42% da tela útil (`svh`, que considera a barra do navegador), entre 220 e 360 px.
4. Texto curto sobre os serviços.
5. "Pedir orçamento pelo WhatsApp".
6. "Ver o que fazemos".

Os dois botões ficam empilhados, com a mesma largura.

**Teclado.** A fita é decorativa: não recebe foco e é ignorada por leitores de tela. A ordem é: pular para o conteúdo, logo, menu, "Pedir orçamento pelo WhatsApp", "Ver o que fazemos". Todos com contorno de foco visível. No celular o menu informa se está aberto e fecha com Esc.

**Movimento reduzido** (preferência do sistema): a fita aparece como desenho parado, já em azul. Não gira nem segue mouse ou dedo, e a dica não aparece.

**Desempenho.** Desenho em `canvas` 2D, sem biblioteca nova; menos placas no celular; não redesenha em repouso nem fora da tela; com economia de dados fica parada. O texto e os botões não esperam o banner.

### 3.3 Demais animações

| Onde | O que faz | No celular |
|---|---|---|
| Entrada da abertura | Título, texto e botões sobem e surgem em sequência, em menos de 1 s. | Igual. |
| Passagens entre seções | Ver 3.4. | Igual. |
| Exemplo da página | O conteúdo desliza na moldura até o botão, que recebe um toque (cerca de 3,6 s). Começa com 60% do desenho na tela. | Igual. |
| Exemplo do Google | Marcador, ficha e rota, em cerca de 3,2 s. Começa com 60% do desenho na tela. | Igual. |
| Convite final | Um traço azul desce do texto até o botão do WhatsApp, que responde com um anel (cerca de 1,7 s). Começa quando o botão está na tela. | Igual. |
| Botões | A seta gira para a diagonal no mouse ou foco. | Leve afundamento no toque. |
| Prévia do projeto | No mouse ou foco, a captura rola por dentro da moldura e a faixa "Ver o site ↗" sobe. | A faixa fica sempre visível; um toque abre o site. |
| Depoimento | "Ler depoimento completo" abre o texto no lugar e vira "Fechar depoimento". | Igual. |

Cada sequência acontece uma vez. Com movimento reduzido, tudo aparece já no estado final e a rolagem suave é desligada. O estilo normal da página já é o estado final: o `MotionOnScroll.tsx` só recua o que ainda está abaixo da tela, então textos e links continuam disponíveis se o JavaScript falhar.

**Cortadas para caber no prazo:** letras do rodapé e deslizamento da captura com a rolagem no celular.

**Ficam de fora**, embora existam na NOP: contadores, faixa de logos de clientes, filtros, slider automático e FAQ.

### 3.4 Passagens entre seções (rodada de 10/12/2026)

**Observado na NOP** (390×844 e 1440×900, rolando em velocidade normal):

- Faixas de largura total mudam de cor (cinza claro, branco, quase preto) com borda reta, que acompanha a rolagem. Não vi parallax, seção presa nem animação da própria faixa.
- Título, texto e blocos começam quando o topo de cada um chega à borda de baixo da tela. Sobem a própria altura enquanto aparecem, em 0,9 s, `cubic-bezier(0.2, 0.7, 0.1, 1)`, e terminam sozinhos, uma única vez. A ordem vem da posição: título, texto, blocos; blocos lado a lado entram juntos.
- O primeiro título depois do banner acende palavra por palavra, acompanhando a rolagem, e volta a apagar quando se sobe.

**Aplicado na Nexa:**

| Passagem | Superfície | Movimento |
|---|---|---|
| Banner → Serviços | Faixa azul-marinho (`#121d38`) | O título acende palavra por palavra com a rolagem; o primeiro cartão sobe e aparece. |
| Serviços → Projeto | Faixa quase preta (`#05070b`) | Título, prévia e texto sobem, cada um ao chegar à tela. |
| Projeto → Convite | Faixa azul-marinho | O cartão sobe e aparece; depois vem o traço até o WhatsApp. |

Adaptações em relação à NOP: a subida é limitada a 120 px (os blocos da Nexa são mais altos); o gatilho fica um pouco acima da borda de baixo, para o movimento ser visto; as palavras não voltam a apagar, para não atrapalhar quem sobe relendo.

### 3.5 Menu no celular

**Observado na NOP:** ao tocar no "=", um painel escuro de tela cheia desce do topo em 1,5 s (curva `ease`). Os links e o botão "X" descem junto, sem sequência própria. O fundo não escurece e o "=" não se transforma: é coberto. Fechar pelo "X" ou por Escape é o mesmo movimento de trás para a frente. **Não observado:** o que o painel faz depois de um toque num link de seção ("Serviços" abre um submenu).

**Aplicado na Nexa:** mesma direção, duração e curvas, com logo, azul e Plus Jakarta Sans. Links grandes à esquerda (Serviços, Projeto) e "Pedir orçamento pelo WhatsApp →" em azul-claro.

- Um novo toque no canto, no meio da animação, inverte o movimento; vale o último toque.
- Fechado, o painel fica invisível e fora do Tab. Aberto, o Tab circula nele e a página não rola.
- Fechar pelo botão ou por Escape devolve o foco ao botão.
- Tocar num link fecha o painel com o mesmo movimento enquanto a página rola até a seção (decisão da Nexa).
- Com movimento reduzido, abre e fecha na hora.

---

## 4. Projeto real e depoimento

**Crédito.** O site se apresenta como "Sobre Carolina Nogueira", "Psicóloga". Crédito aprovado: **"Carolina Nogueira · Psicóloga"**.

**Capturas.** Feitas do site publicado:

- Computador (1280 px): do topo até antes da seção "Depoimentos", em imagem alta para a rolagem dentro da moldura.
- Celular (375 px): a primeira tela.
- **A seção de depoimentos de pacientes do site dela não entra na captura.** A autorização citada é para o site e para o feedback dela.
- Esperar as animações do site terminarem antes de capturar (a entrada começa transparente).
- Salvar em `public/projetos/`, em WebP. Como o `next.config.mjs` desliga a otimização de imagens, a compressão é manual (meta: até 250 KB no total).

**O que a home afirma sobre o trabalho:** apenas o que se vê no site. Não afirma resultados, mais pacientes, posição no Google, manutenção nem perfil no Google para ela.

**Depoimento.** O destaque é o trecho literal da seção 2. O completo fica no mesmo bloco, recolhido, com esta redação, sem alterações:

> “Quero te agradecer sinceramente por todo o suporte, cuidado e dedicação ao longo do desenvolvimento do meu site profissional. Foi um processo muito tranquilo e acolhedor, e isso fez toda a diferença para mim.
>
> O resultado final ficou simplesmente maravilhoso e superou minhas expectativas. Dá para perceber o carinho, a atenção aos detalhes e o compromisso com cada etapa do trabalho. Além disso, fiquei realmente surpresa com a sua criatividade, que trouxe identidade, sensibilidade e profissionalismo ao site de uma forma única.
>
> Sou muito grata por todo o empenho e pela parceria ao longo desse processo. Com certeza, foi um trabalho feito com excelência.
>
> Muito obrigada!”

---

## 5. Correções técnicas

### 5.1 Domínio

O endereço correto é `https://www.agencianexadigital.com`. O endereço sem `www` já redireciona (308) para ele. O site publicado ainda anuncia `nexadigital.com.br` na URL canônica, no Open Graph, nos dados estruturados, no `sitemap.xml` e no `robots.txt`.

| Arquivo | Onde está o domínio antigo |
|---|---|
| `src/lib/constants.ts` | `SITE_METADATA.siteUrl` (alimenta canônica e Open Graph) |
| `src/app/robots.ts` | endereço do sitemap |
| `src/app/sitemap.ts` | `baseUrl` |
| `src/components/StructuredData.tsx` | `@id`, `url`, `logo` e `image` |

### 5.2 Telefones

| Número | Onde aparece | Situação |
|---|---|---|
| `5522988353084`, ou (22) 98835-3084 | `src/lib/constants.ts` (todos os botões do site publicado); `vanilla/js/main.js` | Confirmado como número comercial. A pasta `vanilla/` não foi alterada. |
| `+55-11-99999-9999` | `src/components/StructuredData.tsx`, duas vezes | Número fictício, publicado hoje para o Google. Será removido. |

### 5.3 Links de WhatsApp atuais

Todos usam o número (22) e serão substituídos pelas mensagens da seção 2.

| Local | Mensagem atual |
|---|---|
| Padrão (`constants.ts`) | "...ajudar a minha empresa a vender mais no WhatsApp." |
| Menu | "Gostaria de conversar com a equipe da NEXA Digital." |
| Abertura | "Quero um diagnóstico gratuito do atendimento da minha empresa." |
| Calculadora | "Calculei no site que posso recuperar cerca de R$ .../mês..." |
| Planos (quatro) | Contratação de cada plano, com preços |
| Convite final | "Gostaria de implementar a estrutura de atendimento..." |
| Rodapé | "Gostaria de falar com o time da NEXA Digital." |
| Botão flutuante | "...quero tirar algumas dúvidas." |

### 5.4 Fonte única para domínio e telefone

Usar o `src/lib/constants.ts`, que já existe:

- `SITE_METADATA.siteUrl` passa a ser a única escrita do domínio. `robots.ts`, `sitemap.ts` e `StructuredData.tsx` importam dele.
- `WA_CONFIG.phone` é a única escrita do telefone. Os botões usam `getWhatsAppUrl`, e os dados estruturados montam `+` mais o mesmo número.
- As três mensagens ficam em `WA_CONFIG.messages`.

### 5.5 SEO e compartilhamento

| Item | Hoje | Proposta |
|---|---|---|
| Título | "NEXA Digital — Atração Local, Conversão & Multiatendimento no WhatsApp" | "Nexa Digital: landing page e Perfil da Empresa no Google" |
| Descrição | Cita multiatendimento | "Criamos a página que apresenta seu serviço e cuidamos do perfil da sua empresa no Google e no Maps. Peça orçamento pelo WhatsApp." |
| Palavras-chave | Multiatendimento, automação | "landing page", "perfil da empresa no google", "google meu negócio", "nexa digital" |
| URL canônica | `https://nexadigital.com.br/` | `https://www.agencianexadigital.com/` |
| Open Graph e Twitter | Usam `logo.png` (3600×1260, declarado como 1200×630; traços brancos, que somem em fundo claro) | Imagem nova `public/og-nexa.png`, 1200×630, fundo escuro, logo e o título da abertura. Textos iguais ao título e à descrição novos. |
| Ícone da aba | O logo largo inteiro | Só o símbolo, quadrado, em `src/app/icon.png`. |
| Dados estruturados | Telefone fictício, faixa de preço, três serviços antigos, FAQ | Organização, site e os dois serviços. Sem preço, FAQ, avaliações, endereço ou área atendida. |
| Sitemap | Lista âncoras (`#metodo`, `#planos`...) | Somente a home. |
| Robots | Libera tudo, sitemap no domínio antigo | Mantém a liberação, corrige o endereço. |

### 5.6 Arquivos afetados

- **Editar:** `src/lib/constants.ts`, `src/app/layout.tsx`, `page.tsx`, `globals.css`, `robots.ts`, `sitemap.ts`, `src/components/Header.tsx`, `Hero.tsx`, `FinalCta.tsx`, `Footer.tsx`, `FloatingWhatsApp.tsx`, `StructuredData.tsx`
- **Criar:** `src/components/HeroRibbon.tsx`, `MotionOnScroll.tsx`, `WhatsAppButton.tsx`, `ServicesSection.tsx`, `ProjectSection.tsx`, `public/projetos/*.webp`, `public/og-nexa.png`, `src/app/icon.png`
- **Remover:** `SimulatorSection.tsx`, `RoiCalculator.tsx`, `PlansSection.tsx`, `FaqSection.tsx`, `Marquee.tsx`, `MethodSection.tsx`, `Manifesto.tsx`, `Preloader.tsx`, `ScrollProgress.tsx`, `SpotlightEffect.tsx`

Sem dependências novas.

### 5.7 Prazo

Meta de um dia, buscada com o corte das animações secundárias (seção 3.3). O banner não foi reduzido.

---

## 6. Critérios de aceite

Marcados em 10/12/2026 após build, checagem de tipos, buscas no código e testes no Edge sem interface, em telas de 320×568 a 1920×1080, com toque, mouse, teclado e movimento reduzido simulados. Não houve teste em celular físico, Safari, Firefox ou leitor de tela, e os links do WhatsApp foram conferidos pelo endereço, sem enviar mensagens.

O refinamento do mesmo dia (banner no celular, fita e animações) foi conferido no Edge sem interface: telas de 320×568 a 768×1024 e 1440×900, movimento reduzido e JavaScript desligado.

### Conteúdo

- [x] A home segue a ordem: abertura, serviços, projeto, convite final, rodapé.
- [x] Os textos são os da seção 2.
- [x] Não há preço, prazo, número de resultado, avaliação ou cliente inventado.
- [x] Os dois exemplos fictícios mostram o selo "Exemplo ilustrativo".
- [x] `git grep -niE 'multiatendimento|calculadora|R\$ ?[0-9]' -- src` não encontra nada.
- [x] O destaque e o depoimento completo conferem caractere a caractere com a seção 4.
- [x] "Ver o site" e a prévia abrem o site da psicóloga em nova aba.
- [x] Não há formulário, filtro nem carrossel.

### WhatsApp

- [x] Todo botão comercial com texto diz "Pedir orçamento pelo WhatsApp"; o flutuante, só com ícone, tem esse nome para leitores de tela.
- [x] Cada link abre `wa.me` com o número confirmado e a mensagem da tabela.
- [x] O número e o domínio aparecem escritos uma única vez em `src/`, em `constants.ts`.

### Celular

- [x] Ordem no cartão: identificação, título, fita, texto, botão do WhatsApp, "Ver o que fazemos".
- [x] Em 390×844, o título e a fita aparecem sem rolar; uma rolagem curta mostra texto e botões no mesmo cartão.
- [x] Os dois botões da abertura têm a mesma largura.
- [x] A fita para sozinha em até 4 s.
- [x] Os dois exemplos animam uma vez e terminam legíveis.
- [x] Não há rolagem horizontal a partir de 320 px.
- [x] Arrastar na vertical sobre a fita e sobre a prévia rola a página; arrastar para os lados gira a fita.
- [x] Menu abre, leva à seção e fecha. Áreas de toque têm pelo menos 44 px.
- [x] O painel desce do topo ao abrir e sobe ao fechar; links e "X" vão junto.
- [x] Toques rápidos terminam no estado do último toque, sem camada bloqueando a página.
- [x] Fechar pelo botão ou por Escape devolve o foco ao botão.
- [x] Com movimento reduzido, o menu responde na hora.
- [x] As três passagens têm mudança de faixa e entrada visível, sem prender a rolagem.
- [x] Subir a página ou saltar pelo menu não deixa texto apagado nem escondido.
- [x] O botão flutuante não cobre botões nem o depoimento no fim da rolagem.

### Teclado

- [x] Dá para fazer tudo só com Tab, Shift+Tab, Enter, Espaço e Esc.
- [x] O foco é sempre visível e segue a ordem da leitura.
- [x] "Ler depoimento completo" informa se está aberto ou fechado.
- [x] A fita não recebe foco.

### Movimento reduzido

- [x] Com a preferência ligada, nada se move sozinho nem acompanha mouse, dedo ou rolagem.
- [x] Todo o texto aparece completo, inclusive o título de Serviços.

### Metadados e build

- [x] Título, descrição, canônica, `og:*` e `twitter:*` conferem com a seção 5.5.
- [x] `/sitemap.xml` e `/robots.txt` só citam `www.agencianexadigital.com`.
- [x] `git grep -nE "nexadigital\.com\.br|99999-9999" -- src` não encontra nada.
- [ ] O JSON-LD passa no validador do schema.org sem erros.
- [x] A imagem de compartilhamento tem 1200×630 e é legível.
- [x] `npm run build` termina sem erros.

---

## 7. Decisões em aberto

1. Redirecionar `nexadigital.com.br`, caso o domínio seja seu.
2. Área geográfica de atendimento.
3. Preços.
4. O que a manutenção da página e a gestão do perfil incluem.
5. O que fazer com a pasta `vanilla/`, preservada por enquanto.
