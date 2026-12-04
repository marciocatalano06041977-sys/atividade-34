document.addEventListener("DOMContentLoaded", () => {
    const sessaoSalva = localStorage.getItem("usuarioLogado");
    const spanBoasVindas = document.getElementById("boas-vindas-usuario");
    const btnSair = document.getElementById("btn-sair");
    const linkLogin = document.getElementById("link-login");
    const linkCadastro = document.getElementById("link-cadastro");

    if (!sessaoSalva) return;

    try {
        const usuario = JSON.parse(sessaoSalva);

        if (usuario && usuario.nome) {
            if (spanBoasVindas) {
                spanBoasVindas.textContent = `Olá, ${usuario.nome}!`;
                spanBoasVindas.style.display = "inline-block";
            }

            if (btnSair) {
                btnSair.style.display = "inline-block";
                btnSair.addEventListener("click", () => {
                    localStorage.removeItem("usuarioLogado");
                    window.location.reload();
                });
            }

            if (linkLogin) linkLogin.style.display = "none";
            if (linkCadastro) linkCadastro.style.display = "none";
        }
    } catch (erro) {
        console.error("Erro ao ler a sessão do usuário:", erro);
        localStorage.removeItem("usuarioLogado");
    }

// Adicione dentro do DOMContentLoaded do sessao.js (raiz)
const produtosHome = [
    {
        id: "unit-thermo-red",
        nome: "Thermo Red Fire (100g)",
        imagem: "../assets/thermo-red.jpg",
        preco: 100.37
    },
    {
        id: "unit-gold-curcuma",
        nome: "Gold Curcuma Boost (100g)",
        imagem: "../assets/gold-curcuma.jpg",
        preco: 100.38
    },
    {
        id: "unit-green-herbal",
        nome: "Green Herbal Fit (100g)",
        imagem: "../assets/green-herbal.jpg",
        preco: 100.39
    }
];

document.querySelectorAll(".produtos-container .btn-comprar").forEach((btn, index) => {
    btn.addEventListener("click", (event) => {
        event.preventDefault();
        const produto = produtosHome[index];
        if (!produto) return;

        const carrinho = JSON.parse(localStorage.getItem("carrinho") || "[]");
        const existente = carrinho.findIndex((item) => item.id === produto.id);

        if (existente !== -1) {
            carrinho[existente].quantidade += 1;
        } else {
            carrinho.push({ ...produto, quantidade: 1 });
        }

        localStorage.setItem("carrinho", JSON.stringify(carrinho));
        window.location.href = "pages/carrinho-De-Compras/carrinho.html";
    });
});

});
