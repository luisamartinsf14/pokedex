async function carregarCardsPorTipo(tipo) {

    const cards = document.getElementById("cards");
    const modelo = document.getElementById("modelo-card");

    cards.innerHTML = "Carregando Pokémon...";

    try {

        const resposta = await fetch(`https://pokeapi.co/api/v2/type/${tipo}`);
        const dados = await resposta.json();

        cards.innerHTML = "";

        for (let item of dados.pokemon.slice(0, 6)) {

            const respostaPokemon = await fetch(item.pokemon.url);
            const pokemon = await respostaPokemon.json();

            // Copia o modelo do HTML
            const card = modelo.content.cloneNode(true);

            // Preenche as informações
            card.querySelector(".nome").innerText =
                "#" + pokemon.id + " " + pokemon.name;

            card.querySelector(".imagem").src =
                pokemon.sprites.other["official-artwork"].front_default;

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

            // Adiciona a carta na página
            cards.appendChild(card);
        }

    } catch (erro) {
        cards.innerHTML = "Erro ao carregar os Pokémon.";
        console.log(erro);
    }
}

// Carrega os Pokémon de elétrico
carregarCardsPorTipo("electric");

//developers