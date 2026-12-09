
const equipe = [
    {
        nome: "Luisa Martins",
        funcao: "Líder e desenvolvedora Front-end auxiliar",
        descricao: "Responsável pelo desenvolvimento das páginas.",
        foto: "../img/fotoEU.jpeg"
    },
    {
        nome: "Gabriel Sartori",
        funcao: "Desenvolvedor Back-end",
        descricao: "Responsável pela lógica do projeto.",
        foto: "../img/fotoBIEL.jpeg"
    },
    {
        nome: "Paulo Bertaglia",
        funcao: "Desenvolvedor Front-end",
        descricao: "Responsável pelo Front-end do projeto.",
        foto: "../img/fotoPAULO.jpeg"
    },
    {
        nome: "Julia Garcia",
        funcao: "Designer",
        descricao: "Responsável pelo design do projeto.",
        foto: "../img/fotoJULIA.jpeg"
    },
    {
        nome: "Victor",
        funcao: "Desenvolvedor Back-end auxiliar",
        descricao: "Responsável pelo desenvolvimento do projeto.",
        foto: "../img/fotoVICTOR.jpeg"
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

    card.querySelector(".foto").alt = integrante.nome;

    cards.appendChild(card);
}
