// ========================================
// ENVIAR CONTATO PELO WHATSAPP
// ========================================

document.getElementById("formContato").addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const assuntoSelect = document.getElementById("assunto");
    const assunto = assuntoSelect.options[assuntoSelect.selectedIndex].text;
    const mensagemTexto = document.getElementById("mensagem").value.trim();

    const mensagem = `Olá! Gostaria de entrar em contato com a Academia Fênix.

Nome: ${nome}
E-mail: ${email}
WhatsApp: ${telefone}
Assunto: ${assunto}

Mensagem:
${mensagemTexto}`;

    // Mesmo número utilizado no formulário de matrícula
    const numero = "5585997894042";
    const link = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

    window.open(link, "_blank", "noopener,noreferrer");
});
