// AgroGestor - validação do formulário Fale Conosco
//
// Cada função de validação devolve uma mensagem de erro.
// Se estiver tudo certo, ela devolve "" (texto vazio).

// ---------- Validações ----------

function validarNome(nome) {
    nome = nome.trim();

    // Regra 1: não pode ser em branco
    if (nome === "") {
        return "Digite seu nome completo.";
    }

    // Separa o nome em palavras, ignorando espaços repetidos
    const palavras = [];
    for (const parte of nome.split(" ")) {
        if (parte !== "") {
            palavras.push(parte);
        }
    }

    // Regra 2: precisa de nome e sobrenome
    if (palavras.length < 2) {
        return "Digite nome e sobrenome.";
    }

    // Regra 3: nome e sobrenome com pelo menos 2 letras cada
    const primeiro = palavras[0];
    const ultimo = palavras[palavras.length - 1];
    if (primeiro.length < 2 || ultimo.length < 2) {
        return "O nome e o sobrenome precisam ter pelo menos 2 letras cada.";
    }

    return "";
}

function validarEmail(email) {
    email = email.trim();

    // Regra 1: não pode ser em branco
    if (email === "") {
        return "Digite seu e-mail.";
    }

    // Regra 2: formato válido (algo@algo.algo)
    const arroba = email.indexOf("@");
    const ponto = email.lastIndexOf(".");
    const umaArrobaSo = arroba === email.lastIndexOf("@");
    const semEspaco = !email.includes(" ");

    const formatoOk =
        arroba > 0 &&                    // tem texto antes do @
        umaArrobaSo &&                   // só um @
        ponto > arroba + 1 &&            // tem um ponto depois do @, com texto entre eles
        ponto < email.length - 1 &&      // tem texto depois do último ponto
        semEspaco;                       // sem espaços

    if (!formatoOk) {
        return "Digite um e-mail válido, como nome@exemplo.com.";
    }

    return "";
}

function validarMensagem(mensagem) {
    // Regra 1: não pode ser em branco
    if (mensagem.trim() === "") {
        return "Escreva sua mensagem.";
    }

    // Regra 2: no máximo 500 caracteres
    if (mensagem.length > 500) {
        return "A mensagem pode ter no máximo 500 caracteres.";
    }

    return "";
}

// ---------- Mostrar o erro na tela ----------

function mostrarErro(campo, textoErro) {
    const caixaErro = document.getElementById("erro-" + campo);
    const input = document.getElementById(campo);

    caixaErro.textContent = textoErro;

    if (textoErro === "") {
        input.classList.remove("invalido");
    } else {
        input.classList.add("invalido");
    }
}

// ---------- Eventos ----------

const formulario = document.getElementById("formulario");
const campoMensagem = document.getElementById("mensagem");
const contador = document.getElementById("contador");
const sucesso = document.getElementById("sucesso");

// Atualiza o contador enquanto a pessoa digita a mensagem
campoMensagem.addEventListener("input", function () {
    const total = campoMensagem.value.length;
    contador.textContent = total + " / 500";

    if (total > 500) {
        contador.classList.add("estourou");
    } else {
        contador.classList.remove("estourou");
    }
});

// Ao enviar: valida os três campos e só aceita se todos estiverem certos
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    sucesso.textContent = "";

    const erroNome = validarNome(document.getElementById("nome").value);
    const erroEmail = validarEmail(document.getElementById("email").value);
    const erroMensagem = validarMensagem(campoMensagem.value);

    mostrarErro("nome", erroNome);
    mostrarErro("email", erroEmail);
    mostrarErro("mensagem", erroMensagem);

    if (erroNome === "" && erroEmail === "" && erroMensagem === "") {
        const primeiroNome = document.getElementById("nome").value.trim().split(" ")[0];
        sucesso.textContent = "Obrigado, " + primeiroNome + "! Sua mensagem foi recebida.";
        formulario.reset();
        contador.textContent = "0 / 500";
    }
});
