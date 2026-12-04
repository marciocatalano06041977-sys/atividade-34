const containerPai = document.getElementById('lista-produtos');

const produtos = [
    {
        id: 'kit-thermo-red',
        nome: 'Kit Thermo Red Fire',
        imagem: '../assets/thermo-red.jpg',
        alt: 'Thermo Red Fire',
        descricao: '2 Frasco hermético de 100g com moedor ajustável de cerâmica. Base de Pimenta Caiena, Páprica Defumada e Gengibre.',
        preco: 169.69,
        precoTexto: 'R$ 169,69'
    },
    {
        id: 'kit-gold-curcuma',
        nome: 'Kit Gold Curcuma Boost',
        imagem: '../assets/gold-curcuma.jpg',
        alt: 'Gold Curcuma Boost',
        descricao: '2 Frasco hermético de 100g com moedor ajustável de cerâmica. Potencialize sua imunidade e queima calórica diária.',
        preco: 169.69,
        precoTexto: 'R$ 169,69'
    },
    {
        id: 'kit-green-herbal',
        nome: 'Kit Green Herbal Fit',
        imagem: '../assets/green-herbal.jpg',
        alt: 'Green Herbal Fit',
        descricao: '2 Frasco hermético de 100g com moedor ajustável de cerâmica. Frescor de ervas finas e chá verde em pó.',
        preco: 169.69,
        precoTexto: 'R$ 169,69'
    }
];

const adicionarAoCarrinho = (produto) => {
    const carrinho = JSON.parse(localStorage.getItem('carrinho') || '[]');
    const indiceExistente = carrinho.findIndex((item) => item.id === produto.id);

    if (indiceExistente !== -1) {
        carrinho[indiceExistente].quantidade += 1;
    } else {
        carrinho.push({
            id: produto.id,
            nome: produto.nome,
            imagem: produto.imagem,
            preco: produto.preco,
            quantidade: 1
        });
    }

    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    window.location.href = '../carrinho-De-Compras/carrinho.html';
};

produtos.forEach((produto, index) => {
    containerPai.insertAdjacentHTML('beforeend', `
        <div class="item-produto">
            <img src="${produto.imagem}" alt="${produto.alt}">
            <h3>${produto.nome}</h3>
            <p>${produto.descricao}</p>
            <p class="preco">${produto.precoTexto}</p>
            <button type="button" class="btn-comprar-produto" data-index="${index}" style="background:#5b9e28; color:#fff; padding:0.75rem; border:none; border-radius:25px; font-weight:bold; cursor:pointer;">
                Adicionar ao Carrinho
            </button>
        </div>
    `);
});

document.querySelectorAll('.btn-comprar-produto').forEach((botao) => {
    botao.addEventListener('click', (event) => {
        const idx = Number(event.currentTarget.getAttribute('data-index'));
        adicionarAoCarrinho(produtos[idx]);
    });
});
