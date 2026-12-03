function openNav() {
    document.getElementById("sidebar").style.width = "300px";
    const main = document.getElementById("main");
    if (main) main.style.marginLeft = "300px";
}

function closeNav() {
    document.getElementById("sidebar").style.width = "0";
    const main = document.getElementById("main");
    if (main) main.style.marginLeft = "0";
}


const carousel = document.getElementById("carousel");

let indice = 0;
const imagensVisiveis = 3;

function mover(direcao) {
    const itens = carousel.querySelectorAll(".carousel-item");
    const totalImagens = itens.length;
    const limite = Math.max(0, totalImagens - imagensVisiveis);

    indice += direcao;

    if (indice > limite) {
        indice = 0;
    }

    if (indice < 0) {
        indice = limite;
    }

    if (itens.length === 0) return;

    const larguraItem = itens[0].offsetWidth + 15;

    carousel.style.transform =
        `translateX(-${indice * larguraItem}px)`;
}

function abrirModal(imagem) {
    const modal = document.getElementById("modal");
    const modalImagem = document.getElementById("modalImagem");
    const modalDescricao = document.getElementById("modalDescricao");
    const modalLink = document.getElementById("modalLink");

    modal.style.display = "block";

    modalImagem.src = imagem.src;
    modalImagem.alt = imagem.alt || "Imagem do projeto";
    modalDescricao.innerText =
        imagem.dataset.descricao || "Projeto do portfólio.";
    const linkProjeto = imagem.dataset.link;

    if (linkProjeto) {
        modalLink.href = linkProjeto;
        modalLink.style.display = "inline-block";
    } else {
        modalLink.removeAttribute("href");
        modalLink.style.display = "none";
    }
}

function fecharModal() {
    document.getElementById("modal").style.display = "none";
}

window.addEventListener("click", function(event) {
    const modal = document.getElementById("modal");

    if (event.target === modal) {
        fecharModal();
    }
});

window.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        fecharModal();
    }
});