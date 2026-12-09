# 🎴 PokéCards TCG

## Sobre o projeto

O PokéCards TCG é um site de cartas colecionáveis de Pokémon, desenvolvido como Projeto Integrador do curso Técnico em Desenvolvimento de Sistemas.

O site utiliza a PokéAPI para buscar informações dos Pokémon e exibi-las em cartas.

## Objetivo

Criar um site utilizando HTML, CSS e JavaScript para apresentar cartas de Pokémon de forma organizada e responsiva.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- PokéAPI
- Git e GitHub

## Estrutura do projeto

```text
pokecards-portal/
├── index.html
├── equipe.html
├── pages/
├── css/
├── js/
└── img/
```

## Requisitos Funcionais (RF)

- **RF01:** Mostrar pelo menos 6 Pokémon em cada página elemental.
- **RF02:** Ter uma página inicial.
- **RF03:** Ter páginas de Fogo, Água, Terra e Planta.
- **RF04:** Mostrar imagem e nome dos Pokémon.
- **RF05:** Mostrar informações como tipo, altura e peso.
- **RF06:** Ter uma página apresentando os integrantes da equipe.

## Requisitos Não Funcionais (RNF)

- **RNF01:** O site deve funcionar em computadores e celulares.
- **RNF02:** O site deve ter um visual organizado.
- **RNF03:** O código deve ser organizado em arquivos separados.
- **RNF04:** O site deve apresentar uma mensagem durante o carregamento.
- **RNF05:** O site deve mostrar uma mensagem caso ocorra erro ao buscar os Pokémon.

## Regras de Negócio (RN)

- **RN01:** Cada página deve mostrar Pokémon do seu respectivo tipo.
- **RN02:** A altura deve ser apresentada em metros.
- **RN03:** O peso deve ser apresentado em quilogramas.
- **RN04:** Cada página elemental deve apresentar pelo menos 6 Pokémon.

## Equipe

Adicionar os nomes e as responsabilidades dos integrantes.

## Cronograma

Adicionar as atividades, os responsáveis e as horas de desenvolvimento.

## Kanban

Adicionar o link do quadro de atividades do GitHub Projects.

## Página inicial

<<<<<<< HEAD
Descrever como será a página inicial, incluindo o menu, a apresentação do projeto e os links para as páginas dos Pokémon.
=======
*Descrever o conteúdo e o layout da página inicial.*

# PokéCards TCG — Documentação do Projeto

## 1. Sobre o projeto

O PokéCards TCG é um portal web de cartas colecionáveis Pokémon, desenvolvido utilizando HTML5, CSS3 e JavaScript ES6. O sistema consome os dados da PokéAPI, permitindo visualizar Pokémon organizados em quatro categorias elementais: Fogo, Água, Terra/Pedra e Planta/Grama.

O objetivo é apresentar informações dos Pokémon de maneira dinâmica e visual, simulando cartas colecionáveis de um jogo TCG.

**Tecnologias utilizadas:**
- HTML5
- CSS3
- JavaScript ES6
- PokéAPI (API REST)
- Git e GitHub

## 2. Requisitos funcionais (RF)

Os requisitos funcionais descrevem as funcionalidades que o sistema deverá oferecer.

| Código | Descrição |
|---|---|
| RF01 | Cada página elemental deverá consultar a PokéAPI e apresentar dinamicamente pelo menos 6 cartas de Pokémon pertencentes àquela categoria. |
| RF02 | O sistema deverá possuir uma página inicial com apresentação do projeto e menu de navegação. |
| RF03 | O sistema deverá disponibilizar quatro páginas específicas para os tipos Fogo, Água, Terra/Pedra e Planta/Grama. |
| RF04 | Cada carta deverá apresentar o nome do Pokémon em letras maiúsculas e seu número de identificação (#ID). |
| RF05 | Cada carta deverá apresentar a imagem oficial do Pokémon, seus tipos, altura e peso. |
| RF06 | O sistema deverá possuir uma página de equipe com foto, nome, função, atribuições e link do GitHub de cada integrante. |

## 3. Requisitos não funcionais (RNF)

Os requisitos não funcionais descrevem características de qualidade e funcionamento do sistema.

| Código | Descrição |
|---|---|
| RNF01 | O portal deverá ser responsivo, apresentando 3 colunas em computadores, 2 em tablets e 1 em smartphones. |
| RNF02 | O sistema deverá utilizar HTML5 semântico, organizando corretamente os elementos da página. |
| RNF03 | O código deverá ser organizado em arquivos e pastas separados, facilitando a manutenção e compreensão. |
| RNF04 | O sistema deverá apresentar mensagens visuais de carregamento e de erro caso ocorra uma falha na conexão com a PokéAPI. |
| RNF05 | A navegação deverá ser padronizada entre todas as páginas, mantendo o menu e os caminhos dos links funcionando corretamente. |

## 4. Regras de negócio (RN)

As regras de negócio determinam condições que devem ser respeitadas pelo sistema.

| Código | Descrição |
|---|---|
| RN01 | A altura recebida da PokéAPI deverá ser dividida por 10 para ser apresentada em metros, e o peso deverá ser dividido por 10 para ser apresentado em quilogramas. |
| RN02 | Cada página elemental deverá apresentar somente Pokémon pertencentes ao tipo correspondente àquela página. |
| RN03 | Cada página elemental deverá apresentar no mínimo 6 Pokémon obtidos dinamicamente por meio da PokéAPI. |
| RN04 | Os nomes dos Pokémon deverão ser apresentados em letras maiúsculas nas cartas colecionáveis. |

## 5. Organização do projeto

A estrutura de pastas será organizada da seguinte maneira:

```text
pokecards-portal/
│
├── index.html
├── equipe.html
│
├── pages/
│   ├── fogo.html
│   ├── agua.html
│   ├── terra.html
│   └── planta.html
│
├── css/
│   ├── global.css
│   ├── cards.css
│   └── temas.css
│
├── js/
│   └── api.js
│
└── img/
    ├── logo.png
    └── equipe/
```

## 6. Objetivo do sistema

Oferecer uma experiência de navegação simples e intuitiva, permitindo que os usuários conheçam diferentes Pokémon por meio de cartas colecionáveis, com informações obtidas diretamente da PokéAPI.
>>>>>>> 4aef3224b559ee9671639977f7dcff4e529a4791
