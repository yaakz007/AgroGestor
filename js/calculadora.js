// AgroGestor - calculadora de margem de lucro de uma safra

// Lucro = o que vendeu - o que gastou
function calcularLucro(custo, venda) {
    return venda - custo;
}

// Margem = quanto do que vendeu virou lucro, em porcentagem
function calcularMargem(custo, venda) {
    const lucro = calcularLucro(custo, venda);
    return (lucro / venda) * 100;
}

// Formata um número com 2 casas e vírgula (ex.: 1500 vira "1500,00")
function formatar(numero) {
    return numero.toFixed(2).replace(".", ",");
}

const formCalculadora = document.getElementById("calculadora");
const erroCalculadora = document.getElementById("erro-calculadora");
const resultado = document.getElementById("resultado");

formCalculadora.addEventListener("submit", function (evento) {
    evento.preventDefault();
    erroCalculadora.textContent = "";
    resultado.textContent = "";

    // Troca vírgula por ponto, pra aceitar "4500,50" e "4500.50"
    const custo = Number(document.getElementById("custo").value.replace(",", "."));
    const venda = Number(document.getElementById("venda").value.replace(",", "."));

    if (document.getElementById("custo").value.trim() === "" || isNaN(custo) || custo < 0) {
        erroCalculadora.textContent = "Digite o custo com um número, como 4500.";
        return;
    }
    if (document.getElementById("venda").value.trim() === "" || isNaN(venda) || venda <= 0) {
        erroCalculadora.textContent = "Digite o total vendido com um número maior que zero.";
        return;
    }

    const lucro = calcularLucro(custo, venda);
    const margem = calcularMargem(custo, venda);

    if (lucro >= 0) {
        resultado.textContent = "Deu lucro de R$ " + formatar(lucro) + " (margem de " + formatar(margem) + "%).";
    } else {
        resultado.textContent = "Deu prejuízo de R$ " + formatar(-lucro) + " (margem de " + formatar(margem) + "%).";
    }
});
