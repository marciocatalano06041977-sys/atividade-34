// Senha de demonstração para o modo administrador (em produção, valide no servidor)
const SENHA_ADMIN_DEMO = "admin123";
let adminAutenticado = false;

const cadastrarUsuario = () => {
    // 1. Pego a lista existente e transformo em objeto (caso não exista, uso '[]')
    const listaRecuperada = JSON.parse(localStorage.getItem("usuarios") || "[]");

    // Captura os valores dos campos do formulário
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;
    const confSenha = document.getElementById("conf-senha").value;
    const rg = document.getElementById("rg").value.trim();
    const cpf = document.getElementById("cpf").value.trim();
    const endereco = document.getElementById("endereco").value.trim();
    const cep = document.getElementById("cep").value.trim();
    const cidade = document.getElementById("cidade").value.trim();
    const estado = document.getElementById("estado").value.trim();
    const pais = document.getElementById("pais").value.trim();
    const dataNasc = document.getElementById("data-nasc").value;

    if (senha !== confSenha) {
        alert("As senhas não coincidem. Verifique antes de salvar.");
        return false;
    }

    // Evita duplicidade básica por e-mail ou CPF
    const jaExiste = listaRecuperada.some(
        (u) => u.email.toLowerCase() === email.toLowerCase() || u.cpf === cpf
    );
    if (jaExiste) {
        alert("Já existe um cadastro com este e-mail ou CPF.");
        return false;
    }

    // 2. Adiciona o novo usuário mantendo os dados existentes
    const novaLista = [
        ...listaRecuperada,
        {
            nome,
            email,
            senha,
            rg,
            cpf,
            endereco,
            cep,
            cidade,
            estado,
            pais,
            dataNasc,
            dataCadastro: new Date().toISOString()
        }
    ];

    // 3. Salva os dados no localStorage com os dados antigos + novos dados
    localStorage.setItem("usuarios", JSON.stringify(novaLista));
    alert("Cadastro salvo com sucesso!");

    if (adminAutenticado) {
        renderizarTabelaUsuarios();
    }

    return true;
};

// Funções de mascaramento para conformidade/boas práticas de privacidade (LGPD)
const mascararCpf = (cpf = "") => {
    const digitos = cpf.replace(/\D/g, "");
    if (digitos.length !== 11) return "***.***.***-**";
    return `***.${digitos.slice(3, 6)}.***-${digitos.slice(9, 11)}`;
};

const mascararEmail = (email = "") => {
    const [usuario, dominio] = email.split("@");
    if (!usuario || !dominio) return "***";
    return `${usuario.slice(0, 2)}***@${dominio}`;
};

const escaparHtml = (texto = "") => {
    const div = document.createElement("div");
    div.textContent = String(texto);
    return div.innerHTML;
};

const atualizarVisibilidadeAdmin = () => {
    const areaAdmin = document.getElementById("area-admin-dados");
    const statusAdmin = document.getElementById("status-admin");
    const btnToggleAdmin = document.getElementById("btn-toggle-admin");

    if (!areaAdmin || !statusAdmin || !btnToggleAdmin) return;

    if (adminAutenticado) {
        areaAdmin.hidden = false;
        statusAdmin.textContent = "Modo Administrador ativo: visualização restrita (LGPD).";
        btnToggleAdmin.textContent = "Sair do Modo Administrador";
        renderizarTabelaUsuarios();
    } else {
        areaAdmin.hidden = true;
        statusAdmin.textContent = "Dados ocultos para usuários comuns (proteção LGPD).";
        btnToggleAdmin.textContent = "Acesso Administrador";
        const tbody = document.getElementById("tbody-usuarios");
        if (tbody) tbody.innerHTML = "";
    }
};

const alternarModoAdmin = () => {
    if (adminAutenticado) {
        adminAutenticado = false;
        atualizarVisibilidadeAdmin();
        return;
    }

    const senhaDigitada = prompt("Digite a senha de administrador para visualizar os dados:");
    if (senhaDigitada === null) return;

    if (senhaDigitada === SENHA_ADMIN_DEMO) {
        adminAutenticado = true;
        atualizarVisibilidadeAdmin();
    } else {
        alert("Senha de administrador inválida.");
    }
};

const renderizarTabelaUsuarios = () => {
    const tbody = document.getElementById("tbody-usuarios");
    if (!tbody || !adminAutenticado) return;

    const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");
    const revelarDadosSensiveis = document.getElementById("revelar-sensiveis")?.checked || false;

    tbody.innerHTML = "";

    if (usuarios.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="11">Nenhum registro encontrado no localStorage.</td>
            </tr>
        `;
        return;
    }

    usuarios.forEach((usuario, index) => {
        const tr = document.createElement("tr");

        const emailExibido = revelarDadosSensiveis
            ? escaparHtml(usuario.email)
            : escaparHtml(mascararEmail(usuario.email));

        const cpfExibido = revelarDadosSensiveis
            ? escaparHtml(usuario.cpf)
            : escaparHtml(mascararCpf(usuario.cpf));

        const rgExibido = revelarDadosSensiveis
            ? escaparHtml(usuario.rg)
            : "**.***.***-*";

        const enderecoExibido = revelarDadosSensiveis
            ? escaparHtml(`${usuario.endereco}, ${usuario.cep}`)
            : "Oculto (LGPD)";

        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${escaparHtml(usuario.nome)}</td>
            <td>${emailExibido}</td>
            <td>${rgExibido}</td>
            <td>${cpfExibido}</td>
            <td>${enderecoExibido}</td>
            <td>${escaparHtml(usuario.cidade)}</td>
            <td>${escaparHtml(usuario.estado)}</td>
            <td>${escaparHtml(usuario.pais)}</td>
            <td>${escaparHtml(usuario.dataNasc)}</td>
            <td>
                <button type="button" class="btn-excluir" data-index="${index}">Excluir</button>
            </td>
        `;

        tbody.appendChild(tr);
    });

    tbody.querySelectorAll(".btn-excluir").forEach((botao) => {
        botao.addEventListener("click", (e) => {
            const idx = Number(e.currentTarget.getAttribute("data-index"));
            excluirUsuario(idx);
        });
    });
};

const excluirUsuario = (indice) => {
    if (!adminAutenticado) return;

    const confirmar = confirm("Deseja realmente excluir este registro (direito de eliminação - LGPD)?");
    if (!confirmar) return;

    const listaRecuperada = JSON.parse(localStorage.getItem("usuarios") || "[]");
    listaRecuperada.splice(indice, 1);
    localStorage.setItem("usuarios", JSON.stringify(listaRecuperada));
    renderizarTabelaUsuarios();
};

document.addEventListener("DOMContentLoaded", () => {
    atualizarVisibilidadeAdmin();

    const btnToggleAdmin = document.getElementById("btn-toggle-admin");
    if (btnToggleAdmin) {
        btnToggleAdmin.addEventListener("click", alternarModoAdmin);
    }

    const chkRevelar = document.getElementById("revelar-sensiveis");
    if (chkRevelar) {
        chkRevelar.addEventListener("change", renderizarTabelaUsuarios);
    }

    const form = document.querySelector("form");
    if (form) {
        form.addEventListener("submit", (event) => {
            event.preventDefault();
            const salvou = cadastrarUsuario();
            if (salvou) {
                form.reset();
            }
        });
    }
});




