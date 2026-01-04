// Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Dados completos dos serviços
const servicesData = {
    avaliacao: {
        title: "Avaliação/Consulta",
        price: "A partir de R$ 100,00",
        description: "Avaliação da condição dos pés, unhas e pele para identificar possíveis problemas como calosidade, rachaduras, unhas encravadas etc. Valor que será descontado do valor do serviço contratado.",
        benefits: [
            "Análise completa da estrutura dos pés",
            "Identificação precoce de problemas podológicos",
            "Orientação sobre cuidados preventivos",
            "Plano de tratamento personalizado",
            "Histórico detalhado para acompanhamento"
        ]
    },
    padrao: {
        title: "Podoprofilaxia Padrão",
        price: "A partir de R$ 130,00",
        description: "Corte correto das unhas, lixamento plantar, limpeza de peles ungueais, exfoliação e hidratação.",
        benefits: [
            "Corte técnico e correto das unhas",
            "Lixamento plantar profissional",
            "Remoção de calosidades leves",
            "Hidratação profunda dos pés",
            "Prevenção de problemas futuros"
        ]
    },
    patologica: {
        title: "Podoprofilaxia Patológica",
        price: "A partir de R$ 150,00",
        description: "Corte correto das unhas, lixamento plantar, limpeza de peles ungueais, exfoliação, hidratação e tratamento da patologia identificada tais como: Hiperqueratose, onicofose severa, calos com núcleo e calosidade.",
        benefits: [
            "Tratamento de condições patológicas",
            "Limpeza profunda de peles ungueais",
            "Esfoliação intensiva",
            "Cuidados específicos para diabéticos",
            "Atenção especial a áreas de risco"
        ]
    },
    pontual: {
        title: "Podologia Pontual",
        price: "A partir de R$ 100,00",
        description: "Atendimento focado apenas na queixa principal do paciente, sem podoprofilaxia completa. Indicado para alterações pontuais como calos com núcleo ou calosidades. A realização dependerá da avaliação técnica da podóloga, que verificará se é possível tratar de forma segura e pontual.",
        benefits: [
            "Atendimento rápido e objetivo",
            "Foco na queixa principal do paciente",
            "Solução específica para o problema",
            "Custo-benefício vantajoso",
            "Alívio imediato do desconforto"
        ]
    },
    encravada: {
        title: "Onicocriptose - Unha Encravada",
        price: "A partir de R$ 160,00 a R$ 210,00",
        description: "ONICOCRIPTOSE - I (UNHA ENCRAVADA) Unha com processo inicial de inflamação, valor por lesão a ser tratada. Incluso retorno. R$160,00    ONICOCRIPTOSE - II (UNHA ENCRAVADA) Unha com infecção (presença de pus), valor por lesão a ser tratada. Incluso retorno. R$190,00    ONICOCRIPTOSE - III (UNHA ENCRAVADA) Unha com granuloma, valor por lesão a ser tratada. Incluso retorno. R$210,00    ONICOCRIPTOSE - IV (UNHA ENCRAVADA) Unha com com trauma (fibrose - lesão inflamatória) Bilateral (em ambos os lados) R$250,00    ONICOCRIPTOSE - V (UNHA ENCRAVADA) Unha com com trauma (fibrose - lesão inflamatória Extrema). Valor por lesão a ser tratada, incluso retorno. R$300,00",
        benefits: [
            "Alívio imediato da dor",
            "Tratamento da causa do problema",
            "Técnicas minimamente invasivas",
            "Prevenção de infecções",
            "Orientação para evitar recorrência"
        ]
    },
    profilaxia: {
        title: "Peeling Ungueal + Profilaxia",
        price: "A partir de R$ 200,00",
        description: "Aplicação de ácido, com retorno após 15 dias para remoção da onicofose (profilaxia).",
        benefits: [
            "Remoção de onicofose",
            "Renovação da lâmina ungueal",
            "Melhora estética das unhas",
            "Tratamento preventivo completo",
            "Unhas mais saudáveis e fortes"
        ]
    },
    olho: {
        title: "Cauterização de Verruga (Olho de Peixe)",
        price: "A partir de R$ 100,00",
        description: "Desbaste, aplicação de laser com azul de metileno e ácido.",
        benefits: [
            "Remoção eficaz da verruga",
            "Uso de laserterapia avançada",
            "Alívio da dor ao caminhar",
            "Tratamento da causa viral",
            "Prevenção de novas lesões"
        ]
    },
    tunga: {
        title: "Retirada da Tunga Penetrans (Bicho de Pé)",
        price: "A partir de R$ 160,00",
        description: "Retirada do parasita Tunga penetrans, aplicação de laser para acelerar o processo de cicatrização.",
        benefits: [
            "Remoção completa do parasita",
            "Técnica asséptica e segura",
            "Alívio imediato da coceira",
            "Prevenção de infecções secundárias",
            "Orientação preventiva completa"
        ]
    },
    laser: {
        title: "Laser Terapia - Tratamento de Micose",
        price: "A partir de R$ 1.390,00",
        description: "Plano de tratamento mínimo com 10 sessões - Valor cobrado para tratamento de até 3 unhas já incluso 3 sessões de podoprofilaxia. Acima de 4 unhas será cobrada 1.690,00.",
        benefits: [
            "Tratamento sem medicação oral",
            "Alta taxa de eficácia comprovada",
            "Sem efeitos colaterais sistêmicos",
            "Inclui 3 sessões de podoprofilaxia",
            "Acompanhamento completo do tratamento"
        ]
    },
    ortese: {
        title: "Órtese de Correção",
        price: "A partir de R$ 50,00",
        description: "Uso de dispositivo fixado sobre a unha para correção do formato. Valor cobrado por lâmina de unha.",
        benefits: [
            "Correção gradual e indolor",
            "Previne encravamento recorrente",
            "Não interfere nas atividades diárias",
            "Tratamento ortopédico eficaz",
            "Resultados duradouros e permanentes"
        ]
    },
    onicomia: {
        title: "Onicotomia",
        price: "A partir de R$ 50,00",
        description: "Corte correto das laminas (unhas), evitando possíveis complicações futuras.",
        benefits: [
            "Corte técnico especializado",
            "Avaliação individualizada de cada caso",
            "Prevenção de encravamento",
            "Alívio de dores e desconfortos",
            "Técnica apropriada para cada situação"
        ]
    },
    curativo: {
        title: "Curativo",
        price: "A partir de R$ 80,00",
        description: "Curativo com técnica asséptica, feito com materiais adequados para prevenir infecções, aliviar a dor e favorecer a cicatrização. Indicado para quem não pode ou não se sente seguro em cuidar deste procedimento em casa.",
        benefits: [
            "Técnica asséptica rigorosa",
            "Materiais adequados e esterilizados",
            "Prevenção de infecções",
            "Alívio da dor e desconforto",
            "Favorecimento da cicatrização"
        ]
    },
    restauracao: {
        title: "Restauração de Unha",
        price: "A partir de R$ 100,00",
        description: "Aplicação de resina para restaurar a unha danificada",
        benefits: [
            "Reconstrução de unhas danificadas",
            "Proteção durante o crescimento",
            "Melhora estética imediata",
            "Material biocompatível e seguro",
            "Resultado natural e duradouro"
        ]
    },
    quiro: {
        title: "Quirodatilogia",
        price: "A partir de R$150,00",
        description: "Tratamento focado nas unhas das mãos, patologias como micoses, unhas encravadas, calosidades, unhas espessas, infecções e até condições mais complexas.",
         benefits: [
            "Reconstrução de unhas danificadas",
            "Proteção durante o crescimento",
            "Melhora estética imediata",
            "Material biocompatível e seguro",
            "Resultado natural e duradouro"
        ]
    }
};

// Função para renderizar o conteúdo do serviço
function loadServiceContent() {
    const urlParams = new URLSearchParams(window.location.search);
    const serviceId = urlParams.get('servico');
    const container = document.getElementById('serviceContent');

    if (!serviceId || !servicesData[serviceId]) {
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem;">
                <h2 style="color: #F0C9C9; margin-bottom: 1rem;">Serviço não encontrado</h2>
                <p style="color: #666; margin-bottom: 2rem;">O serviço que você está procurando não existe ou foi removido.</p>
                <a href="index.html#services" class="whatsapp-button" style="background: #F0C9C9;">Voltar para Serviços</a>
            </div>
        `;
        return;
    }

    const service = servicesData[serviceId];

    container.innerHTML = `
        <div class="detail-header">
            <div class="detail-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
            </div>
            <h1 class="detail-title">${service.title}</h1>
            <div class="detail-price">${service.price}</div>
        </div>

        

        <div class="detail-description">
            <p>${service.description}</p>
        </div>

        <div class="cta-container">
            <h3>Pronto para cuidar dos seus pés?</h3>
            <a href="https://api.whatsapp.com/message/JFVYBEHOQ3O5L1?autoload=1&app_absent=0&utm_source=ig" class="whatsapp-button" target="_blank">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                Agendar pelo WhatsApp
            </a>
        </div>
    `;
}

// Carregar o conteúdo quando a página estiver pronta
document.addEventListener('DOMContentLoaded', loadServiceContent);