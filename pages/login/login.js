const validarLogin = () => {
    // 1. Pega os dados dos inputs do login.html (ids: "email" e "senha")
    const emailDigitado = document.getElementById("email").value.trim().toLowerCase();
    const senhaDigitada = document.getElementById("senha").value;

    // 2. Recupera a lista do localStorage (mesma chave "usuarios" usada no cadastro.js)
    const usuariosSalvos = JSON.parse(localStorage.getItem("usuarios")) || [];

    // 3. Procura por um usuário com o mesmo e-mail e senha
    const usuarioEncontrado = usuariosSalvos.find(
        (user) => user.email.toLowerCase() === emailDigitado && user.senha === senhaDigitada
    );

    // 4. Se encontrar, salva a sessão e redireciona; se não, exibe alerta
    if (usuarioEncontrado) {
        // Salva os dados básicos do usuário logado (sem a senha) para uso nas demais páginas
        const sessaoUsuario = {
            nome: usuarioEncontrado.nome,
            email: usuarioEncontrado.email,
            dataLogin: new Date().toISOString()
        };
        localStorage.setItem("usuarioLogado", JSON.stringify(sessaoUsuario));

        alert(`Login realizado com sucesso! Bem-vindo(a), ${usuarioEncontrado.nome}!`);
        window.location.href = "../../index.html";
    } else {
        alert("E-mail ou senha incorretos.");
    }
};

// Intercepta o envio do formulário para validar antes de redirecionar
document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");

    if (form) {
        form.addEventListener("submit", (event) => {
            event.preventDefault(); // Impede o redirecionamento automático do <form action="../../index.html">
            validarLogin();
        });
    }
});