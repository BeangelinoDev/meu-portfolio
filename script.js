document.addEventListener("DOMContentLoaded", function () {

    // Aplica animações de entrada nos elementos marcados com classes de animação
    const elementos = document.querySelectorAll(
        ".animar, .animar-esquerda, .animar-direita, .animar-foto"
    );

    elementos.forEach((el, index) => {
        setTimeout(() => {
            el.classList.add("mostrar");
        }, 150 * index);
    });

    // Valida o formulário de contato, impedindo envio com campos vazios ou e-mail inválido
    const formulario = document.getElementById("formulario-contato");

    if (formulario) {
    formulario.addEventListener("submit", function (event) {
        event.preventDefault();

        let nome = document.getElementById("nome").value.trim();
        let email = document.getElementById("email").value.trim();
        let mensagem = document.getElementById("mensagem").value.trim();

        const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (nome === "" || email === "" || mensagem === "") {
            alert("Preencha todos os campos!");
            return;
        }

        if (!emailValido.test(email)) {
            alert("Digite um e-mail válido!");
            return;
        }

        alert("Mensagem enviada com sucesso!");
        formulario.reset();
    });
}

    // Destaca automaticamente no menu lateral a página que está aberta no momento
    const linksMenu = document.querySelectorAll(".menu a");
    const paginaAtual = window.location.pathname.split("/").pop();

    linksMenu.forEach((link) => {
        const href = link.getAttribute("href");

        if (href === paginaAtual || (paginaAtual === "" && href === "index.html")) {
            link.classList.add("active");
        }

        
    });

    // Define a largura visual das barras de conhecimento exibidas na página de formação
    const barras = document.querySelectorAll(".nivel");

    barras.forEach((barra) => {
        if (barra.classList.contains("html")) barra.style.width = "85%";
        if (barra.classList.contains("css")) barra.style.width = "80%";
        if (barra.classList.contains("js")) barra.style.width = "60%";
        if (barra.classList.contains("git")) barra.style.width = "55%";
        if (barra.classList.contains("resp")) barra.style.width = "50%";
    });

});

document.addEventListener("DOMContentLoaded", function () {

    const botaoTema = document.getElementById("toggleTema");

    // carrega automaticamente o tema salvo anteriormente no navegador
    if (localStorage.getItem("tema") === "light") {
        document.body.classList.add("light");
        if (botaoTema) botaoTema.textContent = "☀️";
    }

    // Permite alternar entre tema escuro e claro, salvando a escolha do usuário
    if (botaoTema) {
        botaoTema.addEventListener("click", () => {
            document.body.classList.toggle("light");

            if (document.body.classList.contains("light")) {
                botaoTema.textContent = "☀️";
                localStorage.setItem("tema", "light");
            } else {
                botaoTema.textContent = "🌙";
                localStorage.setItem("tema", "dark");
            }
        });
    }

});