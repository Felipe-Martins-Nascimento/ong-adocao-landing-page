let animais = [
    { id: 1, nome: "Rex", idade: 3 },
    { id: 2, nome: "Mel", idade: 2 },
    { id: 3, nome: "Thor", idade: 4 }
];

function criarCardAnimal(a) {

    return `
        <div class="card" id="card-${a.id}">

            <div class="animal-imagem">
                <img src="imagens/dog${a.id}.jpg" alt="${a.nome}">
            </div>

            <div class="animal-conteudo">

                <span class="animal-status">
                    Disponível para adoção
                </span>

                <h3>${a.nome}</h3>

                <p>
                    ${a.idade} anos • Vacinado • Muito carinhoso
                </p>
            </div>

        </div>
    `;
}

function carregarAnimais() {

    const div = document.getElementById("listaAnimais");

    if (!div) return;

    div.innerHTML = animais.map(criarCardAnimal).join("");

}

let animalSelecionado = null;

function abrirModal(id) {
    animalSelecionado = id;
    document.getElementById("modal").classList.remove("hidden");
}

const btnCancelar = document.getElementById("btnCancelar");
const btnConfirmar = document.getElementById("btnConfirmar");

if (btnCancelar) {
    btnCancelar.onclick = () => {
        document.getElementById("modal").classList.add("hidden");
        animalSelecionado = null;
    };
}

if (btnConfirmar) {
    btnConfirmar.onclick = () => {

        if (animalSelecionado === null) return;

        const card = document.getElementById(`card-${animalSelecionado}`);

        card.classList.add("fade-out");

        setTimeout(() => {
            animais = animais.filter(a => a.id !== animalSelecionado);
            carregarAnimais();
        }, 400);

        mostrarToast("Adoção realizada com sucesso ❤️");

        document.getElementById("modal").classList.add("hidden");
        animalSelecionado = null;
    };
}

function mostrarToast(msg) {

    const toast = document.getElementById("toast");

    if (!toast) return;

    toast.innerText = msg;
    toast.classList.remove("hidden");

    setTimeout(() => {
        toast.classList.add("hidden");
    }, 2500);

}

document.addEventListener("DOMContentLoaded", () => {
    const links = document.querySelectorAll(".nav-link");
    const currentPage = window.location.pathname.split("/").pop();

    links.forEach(link => {
        const href = link.getAttribute("href");

        if (href === currentPage) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });
});

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        const targetId = this.getAttribute("href").replace("#", "");
        const target = document.getElementById(targetId);

        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

window.addEventListener("scroll", () => {
    const sections = document.querySelectorAll("section");
    const links = document.querySelectorAll(".nav-link");

    let current = "";

    sections.forEach(sec => {
        const top = window.scrollY;
        const offset = sec.offsetTop - 120;
        const height = sec.offsetHeight;

        if (top >= offset && top < offset + height) {
            current = sec.id;
        }
    });

    links.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});

document.querySelectorAll('a[href^="#"]').forEach(btn => {
    btn.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href").replace("#", "");
        const target = document.getElementById(targetId);

        if (target) {
            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

carregarAnimais();

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {
        header.classList.add("scrolled");
    }
    else {
        header.classList.remove("scrolled");
    }

});

const btnTopo = document.getElementById("btnTopo");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {
        btnTopo.classList.add("show");
    }
    else {
        btnTopo.classList.remove("show");
    }

});

btnTopo.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

const reveals = document.querySelectorAll(
    "section, .impacto-card, .galeria-card, .adotado-card, .cta-card"
);

reveals.forEach(el => {
    el.classList.add("reveal");
});

window.addEventListener("scroll", revelarElementos);

function revelarElementos() {

    const trigger = window.innerHeight * 0.85;

    reveals.forEach(el => {

        const top = el.getBoundingClientRect().top;

        if (top < trigger) {
            el.classList.add("active");
        }

    });

}

revelarElementos();

const cursorLight = document.querySelector(".cursor-light");

window.addEventListener("mousemove", (e) => {

    cursorLight.style.left = e.clientX + "px";
    cursorLight.style.top = e.clientY + "px";

});

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});