const equipe = [
    {
        nome: "Luisa Martins",
        funcao: "Líder e desenvolvedora Front-end auxiliar",
        descricao: "Responsável pelo desenvolvimento das páginas.",
        foto: "../img/fotoEU.jpeg",
        github: "https://github.com/luisamartinsf14"
    },
    {
        nome: "Gabriel Sartori",
        funcao: "Desenvolvedor Back-end",
        descricao: "Responsável pela lógica do projeto.",
        foto: "../img/fotoBIEL.jpeg",
        fotoHover: "../img/Biléu-pokémon.jpeg",
        github: "https://github.com/gabrielsgsmartins-spec"
    },
    {
        nome: "Paulo Bertaglia",
        funcao: "Desenvolvedor Front-end",
        descricao: "Responsável pelo Front-end do projeto.",
        foto: "../img/fotoPAULO.jpeg",
        github: "https://github.com/Paulinho2103"
    },
    {
        nome: "Julia Garcia",
        funcao: "Designer",
        descricao: "Responsável pelo design do projeto.",
        foto: "../img/fotoJULIA.jpeg",
        github: "https://github.com/juugarcia2019"
    },
    {
        nome: "Victor Santos",
        funcao: "Desenvolvedor Back-end auxiliar",
        descricao: "Responsável pelo desenvolvimento do projeto.",
        foto: "../img/fotoVICTOR.jpeg",
        github: "https://github.com/victorsantos001-rgb"
    }
];

const cards = document.getElementById("cards-equipe");
const modelo = document.getElementById("modelo-card");

for (let integrante of equipe) {

    const card = modelo.content.cloneNode(true);

    card.querySelector(".nome").innerText = integrante.nome;

    card.querySelector(".funcao").innerText = integrante.funcao;

    card.querySelector(".descricao").innerText = integrante.descricao;

    card.querySelector(".foto").src = integrante.foto;

        const foto = card.querySelector(".foto");

        if (integrante.fotoHover) {
        foto.addEventListener("mouseenter", function() {
            foto.src = integrante.fotoHover;
        });

        foto.addEventListener("mouseleave", function() {
            foto.src = integrante.foto;
        });
        }
        

    card.querySelector(".foto").alt = integrante.nome;

    const botao = card.querySelector(".meu-botao");

    if (integrante.github) {
        botao.addEventListener("click", function() {
            window.location.href = integrante.github;
        });
    } else {
        botao.style.display = "none";
    }

    cards.appendChild(card);
}
