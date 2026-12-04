const recuperarSenha = () => {
    const inputEmail = document.getElementById("email-rec");
    const emailDigitado = inputEmail ? inputEmail.value.trim().toLowerCase() : "";

    if (!emailDigitado) {
        alert("Por favor, digite um e-mail válido.");
        return false;
    }

    // Busca a lista de usuários cadastrados no localStorage
    const usuariosSalvos = JSON.parse(localStorage.getItem("usuarios") || "[]");

    const usuarioEncontrado = usuariosSalvos.find(
        (user) => (user.email || "").toLowerCase() === emailDigitado
    );

    if (!usuarioEncontrado) {
        alert("E-mail não encontrado na base de cadastros local.");
        return false;
    }

    // Registra a solicitação de recuperação para conferência/simulação local
    const solicitacoes = JSON.parse(localStorage.getItem("recuperacoesSenha") || "[]");
    solicitacoes.push({
        email: usuarioEncontrado.email,
        nome: usuarioEncontrado.nome,
        dataSolicitacao: new Date().toISOString()
    });
    localStorage.setItem("recuperacoesSenha", JSON.stringify(solicitacoes));

    alert(`Instruções de recuperação enviadas para ${usuarioEncontrado.email}!`);
    return true;
};

document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");

    if (form) {
        form.addEventListener("submit", (event) => {
            event.preventDefault();
            const recuperou = recuperarSenha();
            if (recuperou) {
                const destino = form.getAttribute("action") || "../login/login.html";
                window.location.href = destino;
            }
        });
    }
});
