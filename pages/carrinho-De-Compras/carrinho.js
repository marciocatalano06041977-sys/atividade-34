const formatarMoeda = (valor) => {
    return Number(valor || 0).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
};

const obterCarrinho = () => {
    try {
        return JSON.parse(localStorage.getItem("carrinho")) || [];
    } catch {
        return [];
    }
};

const salvarCarrinho = (carrinho) => {
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
};

const atualizarCabecalhoSessao = () => {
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
    } catch {
        localStorage.removeItem("usuarioLogado");
    }
};

const renderizarCarrinho = () => {
    const carrinho = obterCarrinho();
    const tbody = document.getElementById("tbody-carrinho");
    const areaTabela = document.getElementById("area-tabela-carrinho");
    const areaResumo = document.getElementById("area-resumo-pedido");
    const msgVazio = document.getElementById("mensagem-carrinho-vazio");
    const btnLimpar = document.getElementById("btn-limpar-carrinho");
    const totalItensEl = document.getElementById("total-itens");
    const valorTotalEl = document.getElementById("valor-total");

    if (!tbody) return;

    if (carrinho.length === 0) {
        tbody.innerHTML = "";
        if (areaTabela) areaTabela.hidden = true;
        if (areaResumo) areaResumo.hidden = true;
        if (btnLimpar) btnLimpar.hidden = true;
        if (msgVazio) msgVazio.hidden = false;
        return;
    }

    if (areaTabela) areaTabela.hidden = false;
    if (areaResumo) areaResumo.hidden = false;
    if (btnLimpar) btnLimpar.hidden = false;
    if (msgVazio) msgVazio.hidden = true;

    tbody.innerHTML = "";

    let somaItens = 0;
    let somaValor = 0;

    carrinho.forEach((item, index) => {
        const subtotal = item.preco * item.quantidade;
        somaItens += item.quantidade;
        somaValor += subtotal;

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>
                <div class="produto-celula">
                    <img src="${item.imagem}" alt="${item.nome}">
                    <strong>${item.nome}</strong>
                </div>
            </td>
            <td>${formatarMoeda(item.preco)}</td>
            <td>
                <div class="controle-qtd">
                    <button type="button" class="btn-qtd" data-acao="diminuir" data-index="${index}">-</button>
                    <span>${item.quantidade}</span>
                    <button type="button" class="btn-qtd" data-acao="aumentar" data-index="${index}">+</button>
                </div>
            </td>
            <td><strong>${formatarMoeda(subtotal)}</strong></td>
            <td>
                <button type="button" class="btn-remover" data-index="${index}">Remover</button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    if (totalItensEl) totalItensEl.textContent = somaItens;
    if (valorTotalEl) valorTotalEl.textContent = formatarMoeda(somaValor);

    // Eventos dos botões + e -
    tbody.querySelectorAll(".btn-qtd").forEach((btn) => {
        btn.addEventListener("click", (e) => {
            const idx = Number(e.currentTarget.getAttribute("data-index"));
            const acao = e.currentTarget.getAttribute("data-acao");
            alterarQuantidade(idx, acao === "aumentar" ? 1 : -1);
        });
    });

    // Eventos do botão Remover
    tbody.querySelectorAll(".btn-remover").forEach((btn) => {
        btn.addEventListener("click", (e) => {
            const idx = Number(e.currentTarget.getAttribute("data-index"));
            removerItem(idx);
        });
    });
};

const alterarQuantidade = (indice, delta) => {
    const carrinho = obterCarrinho();
    if (!carrinho[indice]) return;

    carrinho[indice].quantidade += delta;

    if (carrinho[indice].quantidade <= 0) {
        carrinho.splice(indice, 1);
    }

    salvarCarrinho(carrinho);
    renderizarCarrinho();
};

const removerItem = (indice) => {
    const carrinho = obterCarrinho();
    carrinho.splice(indice, 1);
    salvarCarrinho(carrinho);
    renderizarCarrinho();
};

const finalizarCompra = () => {
    const carrinho = obterCarrinho();
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio.");
        return;
    }

    const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado") || "null");

    if (!usuarioLogado) {
        alert("Faça login ou cadastre-se para finalizar o seu pedido!");
        window.location.href = "../login/login.html";
        return;
    }

    const totalPedido = carrinho.reduce((acc, item) => acc + item.preco * item.quantidade, 0);
    const pedidosSalvos = JSON.parse(localStorage.getItem("pedidos") || "[]");

    pedidosSalvos.push({
        cliente: usuarioLogado.nome,
        email: usuarioLogado.email,
        itens: carrinho,
        total: totalPedido,
        dataPedido: new Date().toISOString()
    });

    localStorage.setItem("pedidos", JSON.stringify(pedidosSalvos));
    localStorage.removeItem("carrinho");

    alert(`Pedido confirmado com sucesso, ${usuarioLogado.nome}! Total: ${formatarMoeda(totalPedido)}`);
    renderizarCarrinho();
};

document.addEventListener("DOMContentLoaded", () => {
    atualizarCabecalhoSessao();
    renderizarCarrinho();

    const btnLimpar = document.getElementById("btn-limpar-carrinho");
    if (btnLimpar) {
        btnLimpar.addEventListener("click", () => {
            if (confirm("Deseja remover todos os itens do carrinho?")) {
                localStorage.removeItem("carrinho");
                renderizarCarrinho();
            }
        });
    }

    const btnFinalizar = document.getElementById("btn-finalizar-compra");
    if (btnFinalizar) {
        btnFinalizar.addEventListener("click", finalizarCompra);
    }
});
