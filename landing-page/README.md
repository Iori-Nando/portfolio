# Canções & Dragões – Landing Page

Landing page responsiva de um produto fictício: Canções & Dragões, um app que toca a trilha sonora de sessões de RPG. A página tem um **player funcional** com quatro cenas (taverna, floresta, masmorra e batalha), cujas músicas são geradas em código. As barras do player mudam de cor e ritmo de acordo com a cena selecionada.

**Demo:** https://Iori-Nando.github.io/portfolio/landing-page/

![Captura de tela da landing page](captura-landing-page.png)

## O que tem na página

- Cabeçalho fixo com navegação
- Player com troca de cena, play/pause e volume
- Itens, passo a passo, classes (planos) e perguntas frequentes
- Formulário de lista de espera com validação de e-mail

## Como o áudio funciona

Não há arquivos de música. Cada cena é uma pequena partitura em JavaScript (escala, melodia e linha de baixo), e a **Web Audio API** toca as notas com osciladores. A cena de batalha também usa ruído filtrado como percussão.

## Decisões de design

- **Mobile-first:** o CSS base é para celular, e telas maiores entram com `min-width`
- **Acessibilidade:** link para pular ao conteúdo, foco visível, botões com `aria-pressed` e animação desligada para quem prefere menos movimento
- **Sem bibliotecas:** HTML, CSS e JavaScript puros

## O que aprendi

- Gerar áudio com a Web Audio API (osciladores, envelopes de volume e agendamento)
- Construir layouts com CSS Grid e Flexbox, com mobile-first
- Validar formulários com JavaScript e expressão regular
- Respeitar a política de autoplay dos navegadores (o som só começa após um clique)

## Como rodar

Baixe os arquivos e abra o `index.html` no navegador.

## Música e sons de cada cena

As músicas foram compostas no estilo de aventuras clássicas: melodia de flauta ou pulso, harpa em arpejo, baixo e percussão, tudo passando por um reverb gerado em código. Os sons de ambiente são raros, suaves e limpos (sem ruído contínuo):

- **Taverna:** estalinhos de lareira, canecas tilintando e uma risada distante
- **Floresta:** cantos de pássaros e rajadas de vento ocasionais
- **Masmorra:** zumbido grave, gotas com eco e vento distante
- **Batalha:** metal contra metal, ao longe

As barras do player usam um `AnalyserNode`: cada barra escuta uma faixa de frequência e tem seu próprio jeito de subir e descer, então elas seguem o ritmo real da música.
