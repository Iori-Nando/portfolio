# Ficha de RPG Digital

Ficha de personagem online com rolador de dados, feita para mesas de RPG. Calcula os modificadores sozinha e salva tudo no navegador.

**Demo:** https://Iori-Nando.github.io/portfolio/ficha-digital/

![Captura de tela da ficha](captura-ficha-digital.png)

## Funcionalidades

- Nome, classe e nível do personagem
- Seis atributos com modificador calculado automaticamente (regra de D&D)
- Pontos de vida com botões de + e − e barra que muda de cor
- Clique em um atributo para rolar um d20 com o modificador
- Rolador de dados livre (d4 a d100), com quantidade e bônus
- Histórico das últimas rolagens
- Anotações livres
- Tudo é salvo automaticamente (localStorage)

## Tecnologias

HTML, CSS e JavaScript puro, sem bibliotecas.

## O que aprendi

- Transformar regras de um jogo em funções de JavaScript
- Gerar elementos da página dinamicamente a partir de uma lista
- Usar `Math.random()` para sortear números
- Salvar e carregar dados com `localStorage`
- Projetar uma interface com foco em usabilidade e acessibilidade

## Como rodar

Baixe os arquivos e abra o `index.html` no navegador.

## Novidades

- Rolador com animação e opção de somar o modificador de um atributo
- Até 3 habilidades personalizadas, cada uma com seus dados, atributo e bônus
- Campos numéricos sem as setinhas laterais
