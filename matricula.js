
// ========================================
// RECUPERAR PLANO ESCOLHIDO
// ========================================

const parametros = new URLSearchParams(window.location.search);

const plano = parametros.get("plano");
const preco = parametros.get("preco");

const nomePlano = document.getElementById("nomePlano");
const precoPlano = document.getElementById("precoPlano");

// ========================================
// EXIBIR PLANO SELECIONADO
// ========================================

if (plano && preco) {
    nomePlano.textContent = plano;

    const valorFormatado = Number(preco).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    precoPlano.textContent = `Investimento: ${valorFormatado}`;

} else {
    nomePlano.textContent = "Nenhum plano selecionado";
    precoPlano.textContent = "Escolha seu plano na página de planos.";
}

// ========================================
// ENVIO DO FORMULÁRIO
// ========================================

document.getElementById("formMatricula").addEventListener("submit", function(event) {

    event.preventDefault();

    if (!plano || !preco) {
        alert("Por favor, escolha um plano antes de continuar.");
        return;
    }

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const telefone = document.getElementById("telefone").value;
    const nascimento = document.getElementById("nascimento").value;
    const horario = document.getElementById("horario").value;

    const mensagem = `
Olá! Gostaria de solicitar minha matrícula na Academia Fênix.

Nome: ${nome}
E-mail: ${email}
WhatsApp: ${telefone}
Nascimento: ${nascimento}
Horário: ${horario}

Plano: ${plano}
Preço: ${Number(preco).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
})}
    `;

    // Número oficial da academia
    const numero = "5585997894042";

    const link = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

    window.open(link, "_blank");

});
