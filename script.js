// Filtro de Tecnologias (Todas, Front-end, Back-end Júnior)
const filterButtons = document.querySelectorAll('.filter-btn');
const techCards = document.querySelectorAll('.tech-card');

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        filterButtons.forEach((btn) => btn.classList.remove('active'));
        button.classList.add('active');

        const filter = button.getAttribute('data-filter');

        techCards.forEach((card) => {
            const category = card.getAttribute('data-category');
            if (filter === 'todos' || filter === category) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Seleção rápida de assunto (Orçamento de Site ou Vaga)
function selecionarAssunto(tipo) {
    const select = document.getElementById('assunto');
    const form = document.getElementById('contact-form');

    if (tipo === 'site') {
        select.value = 'Orçamento de Site (Front-end)';
    } else if (tipo === 'vaga') {
        select.value = 'Oportunidade de Emprego / Contratação';
    }

    form.scrollIntoView({ behavior: 'smooth' });
    document.getElementById('nome').focus();
}

// Copiar e-mail com feedback visual
function copiarEmail() {
    const email = 'allisonloanrodrigues@gmail.com';
    const feedback = document.getElementById('copy-feedback');

    navigator.clipboard.writeText(email).then(() => {
        feedback.textContent = 'E-mail copiado com sucesso!';
        setTimeout(() => {
            feedback.textContent = 'Clique para copiar o e-mail';
        }, 3000);
    });
}

// Envio do formulário direto para o WhatsApp
document.getElementById('contact-form').addEventListener('submit', function (e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const assunto = document.getElementById('assunto').value;
    const mensagem = document.getElementById('mensagem').value.trim();

    const texto = `Olá Allison! Meu nome é ${nome}.\nAssunto: ${assunto}\nMensagem: ${mensagem}`;
    const urlWhatsApp = `https://wa.me/5511950303024?text=${encodeURIComponent(texto)}`;

    window.open(urlWhatsApp, '_blank', 'noopener,noreferrer');
});