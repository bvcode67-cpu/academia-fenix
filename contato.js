const parametros = new URLSearchParams(window.location.search);
const plano = parametros.get("plano");

if (plano) {
    document.getElementById("planoEscolhido").textContent = plano;
}