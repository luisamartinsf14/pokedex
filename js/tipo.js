// Script compartilhado pelas páginas de tipos (fogo, água, elétrico, planta e terra).
// O tipo vem do atributo data-tipo da tag <script> (ex.: data-tipo="fire").

const tipo = document.currentScript.dataset.tipo;
const POR_PAGINA = 6;

const cards = document.getElementById("cards");
const modelo = document.getElementById("modelo-card");
const botao = document.getElementById("carregar-mais");

let listaPokemon = [];   // todos os Pokémon do tipo (nome + url)
let posicao = 0;         // quantos já foram exibidos

// Busca os dados de um Pokémon e monta a carta (sem inserir na página)
async function criarCard(item) {

    const resposta = await fetch(item.pokemon.url);
    const pokemon = await resposta.json();

    // Copia o modelo do HTML
    const card = modelo.content.cloneNode(true);

    // Preenche as informações
    card.querySelector(".nome").innerText =
        "#" + pokemon.id + " " + pokemon.name;

    // Algumas formas especiais não têm artwork oficial: usa o sprite comum
    card.querySelector(".imagem").src =
        pokemon.sprites.other["official-artwork"].front_default ||
        pokemon.sprites.front_default;

    card.querySelector(".imagem").alt = pokemon.name;

    card.querySelector(".altura").innerText =
        (pokemon.height / 10).toFixed(1);

    card.querySelector(".peso").innerText =
        (pokemon.weight / 10).toFixed(1);

    card.querySelector(".hp").innerText =
        pokemon.stats[0].base_stat;

    // Adiciona os tipos
    const tipos = card.querySelector(".tipos");

    for (let tipoPokemon of pokemon.types) {
        const span = document.createElement("span");

        span.innerText = tipoPokemon.type.name;
        span.className = "tipo";

        tipos.appendChild(span);
    }

    return card;
}

// Mostra os próximos 6 Pokémon da lista (usado na carga inicial e no botão)
async function carregarProximos() {

    botao.disabled = true;
    botao.innerText = "Carregando...";

    try {
        const lote = listaPokemon.slice(posicao, posicao + POR_PAGINA);

        // Busca o lote em paralelo, mantendo a ordem original
        const novosCards = await Promise.all(lote.map(criarCard));

        // Só mexe na página depois que deu tudo certo (evita carta pela metade)
        if (posicao === 0) {
            cards.innerHTML = "";
        }

        for (let card of novosCards) {
            cards.appendChild(card);
        }

        posicao += lote.length;

        // Esconde o botão quando não há mais Pokémon do tipo
        if (posicao >= listaPokemon.length) {
            botao.hidden = true;
        } else {
            botao.hidden = false;
        }

    } catch (erro) {
        console.log(erro);

        if (posicao === 0) {
            cards.innerHTML = "Erro ao carregar os Pokémon.";
        } else {
            botao.innerText = "Erro ao carregar. Tentar novamente";
            botao.disabled = false;
            return;
        }
    }

    botao.innerText = "Carregar mais 6 Pokémon";
    botao.disabled = false;
}

async function iniciar() {

    cards.innerHTML = "Carregando Pokémon...";
    botao.hidden = true;

    try {
        const resposta = await fetch(`https://pokeapi.co/api/v2/type/${tipo}`);
        const dados = await resposta.json();

        listaPokemon = dados.pokemon;

        await carregarProximos();

    } catch (erro) {
        cards.innerHTML = "Erro ao carregar os Pokémon.";
        console.log(erro);
    }
}

botao.addEventListener("click", carregarProximos);

iniciar();

//developers
