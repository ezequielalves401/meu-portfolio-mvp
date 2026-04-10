// 1. Lista de projetos personalizada com sua experiência real
const meusProjetos = [
    {
        titulo: "Padronização de Digitalização",
        descricao: "Desenvolvimento de um guia técnico para digitalização de documentos em formato JPEG, otimizando o fluxo de trabalho no cartório.",
        link: "https://github.com/SEU-USUARIO/meu-portfolio-mvp" // Link para este repositório
    },
    {
        titulo: "Log de Ocorrências Profissionais",
        descricao: "Criação de um sistema de registro de atos notariais e procedimentos técnicos para aumentar a segurança jurídica e organização.",
        link: "#"
    },
    {
        titulo: "Configuração de Rede e Impressão",
        descricao: "Projeto de implementação de servidores de impressão Epson em rede Wi-Fi para múltiplos terminais de atendimento.",
        link: "#"
    }
];

// 2. Selecionando o local no HTML
const container = document.getElementById('lista-projetos');

// 3. Renderizando os projetos
meusProjetos.forEach(projeto => {
    const card = `
        <article class="card-projeto">
            <h3>${projeto.titulo}</h3>
            <p>${projeto.descricao}</p>
            <span style="color: #888; font-style: italic; font-size: 0.9rem;">
                🚀 Projeto em desenvolvimento
            </span>
        </article>
    `;
    container.innerHTML += card;
});