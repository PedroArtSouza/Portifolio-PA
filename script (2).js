function darkmode() {
    document.body.classList.toggle('dark')
}

function darkmode() {
    const body = document.body;
    const iconeSol = document.getElementById("iconesol");
    const iconeLua = document.getElementById("iconelua");

    body.classList.toggle("dark");

    if (body.classList.contains("dark")) {
        iconeSol.style.display = "block";
        iconeLua.style.display = "none";
    } else {
        iconeSol.style.display = "none";
        iconeLua.style.display = "block";
    }
}

const meuFormulario = document.getElementById("meuFormulario");

meuFormulario.addEventListener("submit", function (event) {
    event.preventDefault();

    emailjs.sendForm('service_tytdvwj', 'template_uszg192', this)
        .then(function () {
            alert('E-mail enviado com sucesso!');
            form.reset();
        }, function (error) {
            alert('Ocorreu um erro ao enviar o e-mail: ', error);
        });

    meuFormulario.reset();
})
