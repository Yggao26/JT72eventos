// Script simples para interatividade

// Quando clica no botão "Explore Nossos Eventos", desce para a seção de eventos
document.querySelector(".btn-primary").addEventListener("click", function () {
  document.getElementById("events").scrollIntoView({ behavior: "smooth" });
});

// Quando clica em "Inscrever-se", mostra uma mensagem (futuramente conectaremos a um formulário)
const inscricaoBtns = document.querySelectorAll(
  ".btn-secondary:not(#login-btn):not(#logout-btn)",
);
inscricaoBtns.forEach((btn) => {
  btn.addEventListener("click", function () {
    alert(
      "Obrigado! Em breve você receberá um email com os detalhes do evento.",
    );
  });
});

// Menu navegação - rolar suave
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// ==================== INTEGRAÇÃO DE AUTENTICAÇÃO ====================
// Função para atualizar status de autenticação
function atualizarStatusAutenticacao() {
  const isAuthenticated = localStorage.getItem("jt72_authenticated") === "true";

  const loginLi = document.getElementById("login-li");
  const userInfoLi = document.getElementById("user-info-li");
  const logoutLi = document.getElementById("logout-li");
  const userInfo = document.getElementById("userInfo");
  const userName = document.getElementById("userName");

  if (isAuthenticated) {
    // Se está autenticado, esconde login e mostra nome do usuário e logout
    if (loginLi) loginLi.style.display = "none";
    if (userInfoLi) userInfoLi.style.display = "block";
    if (logoutLi) logoutLi.style.display = "block";

    if (userInfo && userName) {
      const user = JSON.parse(localStorage.getItem("jt72_user"));
      if (user) {
        userName.textContent = user.username;

        // Se for admin, torna o nome clicável para ir para admin.html
        if (user.role === "administrador" || user.username === "admin") {
          userInfo.style.cursor = "pointer";
          userInfo.onclick = function () {
            window.location.href = "admin.html";
          };
        }
      }
    }
  } else {
    // Se não está autenticado, mostra login e esconde nome do usuário e logout
    if (loginLi) loginLi.style.display = "block";
    if (userInfoLi) userInfoLi.style.display = "none";
    if (logoutLi) logoutLi.style.display = "none";
  }
}

// Verificar autenticação ao carregar a página
document.addEventListener("DOMContentLoaded", function () {
  atualizarStatusAutenticacao();

  // Botão de login
  const loginBtn = document.getElementById("login-btn");
  if (loginBtn) {
    loginBtn.addEventListener("click", function () {
      window.location.href = "login.html";
    });
  }

  // Botão de logout
  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
      localStorage.removeItem("jt72_user");
      localStorage.removeItem("jt72_authenticated");
      window.location.href = "index.html";
    });
  }
});

// EVENTOS PASSADOS E FILTRAGEM
const eventosPassados = [
  {
    id: 1,
    name: "Campeonato de Motos Customizadas 2025",
    date: "15/12/2025",
    type: "competição",
    image:
      "https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=600&q=80",
    winner: "Vencedor: Carlos Mendes (Harley-Davidson Custom)",
    description:
      "Competição de motos customizadas com premiação em dinheiro. O campeão foi Carlos Mendes com sua Harley-Davidson totalmente personalizada. Mais de 200 participantes compareceram ao evento.",
    location: "São Paulo - SP",
    detailedInfo: {
      horario: "08:00 - 18:00",
      participantes: "215 pilotos inscritos",
      premiacao:
        "1º lugar: R$ 15.000 | 2º lugar: R$ 8.000 | 3º lugar: R$ 5.000",
      categorias: "Custom, Clássico, Moderno, Experimental",
      destaques:
        "A moto vencedora possuía pintura custom em 3D com efeito de profundidade. Motor V-Twin turbo com 185 cv.",
      fotos: [
        "https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=400&q=80",
        "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=400&q=80",
      ],
    },
  },
  {
    id: 2,
    name: "Workshop de Restauração de Clássicos",
    date: "10/11/2025",
    type: "workshop",
    image:
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=600&q=80",
    winner: "Destaque: Projeto restaurado - Honda CB 550 de 1976",
    description:
      "Workshop intensivo sobre restauração de motos clássicas. O destaque foi a restauração completa de uma Honda CB 550 original de 1976. Participantes aprenderam técnicas tradicionais de restauração.",
    location: "Belo Horizonte - MG",
    detailedInfo: {
      horario: "09:00 - 17:00 (3 dias)",
      participantes: "45 participantes",
      instrutor:
        "Jorge Oliveira - Especialista em motos clássicas com 30 anos de experiência",
      topicos:
        "Restauração de motor, pintura clássica, eletricidade vintage, acabamento automotivo",
      destaques:
        "Honda CB 550 foi completamente restaurada durante o workshop, retornando aos padrões de 1976 com componentes originais recuperados.",
      fotos: [
        "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=400&q=80",
        "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=400&q=80",
      ],
    },
  },
  {
    id: 3,
    name: "Rally Nordeste 2025",
    date: "25/10/2025",
    type: "rally",
    image:
      "https://images.unsplash.com/photo-1517016817700-931e23f6288f?auto=format&fit=crop&w=600&q=80",
    winner: "Vencedor: Equipe Moto Aventura (1º lugar na categoria trail)",
    description:
      "Rally de motos off-road pelo Nordeste com 5 etapas. A equipe 'Moto Aventura' venceu na categoria trail, completando todo o percurso em tempo recorde. Aproximadamente 150 motociclistas participaram.",
    location: "Ceará",
    detailedInfo: {
      horario: "5 dias consecutivos",
      participantes: "156 pilotos de 8 estados",
      etapas: "Fortaleza → Crato → Juazeiro do Norte → Araripe → Picos",
      distancia: "Total de 520 km de trilha off-road",
      destaques:
        "Equipe Moto Aventura completou o percurso em 15h23min, melhorando o recorde anterior em 2h15min. Condições climáticas desafiadoras com chuva nas últimas deux etapas.",
      fotos: [
        "https://images.unsplash.com/photo-1517016817700-931e23f6288f?auto=format&fit=crop&w=400&q=80",
        "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=400&q=80",
      ],
    },
  },
  {
    id: 4,
    name: "Meet & Grind: Encontro de Pilotos Profissionais",
    date: "08/09/2025",
    type: "meet",
    image:
      "https://images.unsplash.com/photo-1519999482648-25049ddd37b1?auto=format&fit=crop&w=600&q=80",
    winner: "Destaque: Palestra com piloto campeão mundial Viktor Novikov",
    description:
      "Encontro exclusivo com pilotos profissionais de motovelocidade. O destaque foi a palestra do campeão mundial Viktor Novikov sobre técnicas de pilotagem em pista. Mais de 300 fãs compareceram.",
    location: "Autódromo de Interlagos - São Paulo",
    detailedInfo: {
      horario: "14:00 - 22:00",
      participantes: "350 fãs e profissionais",
      palestrantes:
        "Viktor Novikov (campeão mundial MotoE), Enzo Ferrari (piloto local), Marina Simões (mulher piloto profissional)",
      atividades:
        "Palestra aberta, sessão de fotos, autógrafos, tour pela pista, mini trilha com pilotos amadores",
      destaques:
        "Viktor Novikov compartilhou histórias emocionantes sobre sua carreira e deu dicas exclusivas de pilotagem. Um fã foi convidado para fazer uma volta na pista pilotado por um profissional.",
      fotos: [
        "https://images.unsplash.com/photo-1519999482648-25049ddd37b1?auto=format&fit=crop&w=400&q=80",
        "https://images.unsplash.com/photo-1503763484-b56d2372cfc3?auto=format&fit=crop&w=400&q=80",
      ],
    },
  },
  {
    id: 5,
    name: "Trilha Extrema nas Serras",
    date: "20/08/2025",
    type: "rally",
    image:
      "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=600&q=80",
    winner: "Vencedor: Anderson Silva (categoria cross country)",
    description:
      "Trilha desafiadora com 120 km de percurso. Anderson Silva venceu a categoria cross country com tempo de 4h45min. O evento contou com resgate e equipe médica em pontos estratégicos.",
    location: "Serra da Mantiqueira - MG",
    detailedInfo: {
      horario: "06:00 - 17:00",
      participantes: "89 pilotos",
      dificuldade: "Nível Extremo (rochas, lama, água, íngremes)",
      premios: "Troféu + Equipamento de proteção Alpinestars",
      destaques:
        "Anderson Silva, piloto experiente em cross country, completou com folga de 15 minutos. 3 pilotos precisaram de resgate, mas nenhum ferimento sério. Equipe médica atuou 2 vezes.",
      fotos: [
        "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=400&q=80",
        "https://images.unsplash.com/photo-1517016817700-931e23f6288f?auto=format&fit=crop&w=400&q=80",
      ],
    },
  },
  {
    id: 6,
    name: "Workshop de Mecânica Avançada",
    date: "15/07/2025",
    type: "workshop",
    image:
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=600&q=80",
    winner: "Certificado: 45 profissionais certificados em manutenção avançada",
    description:
      "Workshop de 3 dias sobre mecânica avançada de motocicletas. 45 profissionais foram certificados. Conteúdo cobriu diagnósticos eletrônicos, suspensão e sistemas de freio hidráulico.",
    location: "São Paulo - SP",
    detailedInfo: {
      horario: "08:00 - 18:00 (3 dias)",
      participantes: "45 mecânicos profissionais",
      instrutor: "Dr. Roberto Oliveira - Engenheiro da Kawasaki Brasil",
      topicos:
        "Diagnóstico OBD2, sensores, ignição eletrônica, suspensão inverted, freios ABS, regulação de válvulas",
      destaques:
        "Todos os 45 participantes passaram no exame final. 12 receberam menção honrosa por desempenho excepcional. Certificados reconhecidos pela associação de mecânicos.",
      fotos: [
        "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=400&q=80",
        "https://images.unsplash.com/photo-1517016817700-931e23f6288f?auto=format&fit=crop&w=400&q=80",
      ],
    },
  },
];

const filterInput = document.getElementById("filter-input");
const filterType = document.getElementById("filter-type");
const filterBtn = document.getElementById("filter-btn");
const pastEventsList = document.getElementById("past-events-list");

// Função para renderizar eventos
function renderizarEventosPassados(eventos) {
  pastEventsList.innerHTML = eventos
    .map(
      (evento) => `
    <div class="past-event-card">
      <img src="${evento.image}" alt="${evento.name}" />
      <div class="past-event-content">
        <h3>${evento.name}</h3>
        <div class="event-meta">
          <p><strong>Data:</strong> ${evento.date}</p>
          <p><strong>Local:</strong> ${evento.location}</p>
        </div>
        <div class="winner">${evento.winner}</div>
        <p>${evento.description}</p>
        <button class="btn-primary details-btn" data-id="${evento.id}">Saiba Mais</button>
      </div>
    </div>
  `,
    )
    .join("");

  // Adicionar event listeners aos botões "Saiba Mais"
  document.querySelectorAll(".details-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      const eventoId = this.getAttribute("data-id");
      abrirModalDetalhes(eventoId);
    });
  });
}

// Função para abrir modal de detalhes
function abrirModalDetalhes(eventoId) {
  const evento = eventosPassados.find((e) => e.id == eventoId);
  if (!evento) return;

  const detalhes = evento.detailedInfo;
  const fotos = detalhes.fotos
    .map((foto) => `<img src="${foto}" alt="Foto do evento" />`)
    .join("");

  const fotosHTML = detalhes.fotos
    .map(
      (foto, index) =>
        `<a href="${foto}" download="evento-${evento.id}-foto-${index + 1}.jpg">Baixar Foto ${index + 1}</a>`,
    )
    .join("");

  const conteudo = `
    <h2>${evento.name}</h2>
    <div class="event-details-grid">
      <div class="detail-section">
        <h3>📅 Data e Horário</h3>
        <p><strong>Data:</strong> ${evento.date}</p>
        <p><strong>Horário:</strong> ${detalhes.horario}</p>
      </div>
      <div class="detail-section">
        <h3>📍 Local e Participantes</h3>
        <p><strong>Local:</strong> ${evento.location}</p>
        <p><strong>${detalhes.participantes}</strong></p>
      </div>
      <div class="detail-section">
        <h3>🏆 Resultado</h3>
        <p>${evento.winner}</p>
      </div>
      <div class="detail-section">
        <h3>🎖️ Informações</h3>
        <p>${detalhes.instrutor || detalhes.premiacao || detalhes.dificuldade || "N/A"}</p>
      </div>
    </div>
    
    <div class="detail-section">
      <h3>📋 Detalhes do Evento</h3>
      <p><strong>Categorias/Tópicos:</strong> ${detalhes.categorias || detalhes.topicos || detalhes.etapas || "N/A"}</p>
      <p><strong>Destaques:</strong> ${detalhes.destaques}</p>
    </div>
    
    <div class="details-photos">
      <h3>📸 Fotos do Evento</h3>
      ${fotos}
    </div>
    
    <div class="photo-downloads">
      <button id="toggle-downloads">Ver fotos do evento</button>
      <div id="download-list" class="download-list">
        ${fotosHTML}
      </div>
    </div>
  `;

  document.getElementById("modal-details-body").innerHTML = conteudo;
  document.getElementById("details-modal").style.display = "block";

  // Toggle para mostrar/ocultar lista de download
  const toggleDownloadsBtn = document.getElementById("toggle-downloads");
  const downloadList = document.getElementById("download-list");
  if (toggleDownloadsBtn && downloadList) {
    toggleDownloadsBtn.addEventListener("click", function () {
      const isVisible = downloadList.style.display === "flex";
      downloadList.style.display = isVisible ? "none" : "flex";
      toggleDownloadsBtn.textContent = isVisible
        ? "Ver fotos do evento"
        : "Ocultar fotos do evento";
    });
  }
}

// Fechar modal de detalhes
document.getElementById("close-details").addEventListener("click", function () {
  document.getElementById("details-modal").style.display = "none";
});

// Fechar modal ao clicar fora
window.addEventListener("click", function (event) {
  const detailsModal = document.getElementById("details-modal");
  if (event.target === detailsModal) {
    detailsModal.style.display = "none";
  }
});

// Função de filtragem
function filtrarEventos() {
  const termo = filterInput.value.toLowerCase().trim();
  const tipo = filterType.value;

  let eventosFiltratos = eventosPassados;

  // Filtrar por tipo
  if (tipo) {
    eventosFiltratos = eventosFiltratos.filter((e) => e.type === tipo);
  }

  // Filtrar por termo de busca
  if (termo) {
    eventosFiltratos = eventosFiltratos.filter(
      (e) =>
        e.name.toLowerCase().includes(termo) ||
        e.winner.toLowerCase().includes(termo) ||
        e.description.toLowerCase().includes(termo) ||
        e.location.toLowerCase().includes(termo),
    );
  }

  renderizarEventosPassados(eventosFiltratos);
}

// Event listeners para filtros
filterBtn.addEventListener("click", filtrarEventos);
filterInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    filtrarEventos();
  }
});
filterType.addEventListener("change", filtrarEventos);

// Renderizar todos os eventos ao carregar
window.addEventListener("load", function () {
  renderizarEventosPassados(eventosPassados);
});

// LOGIN E LOGOUT
const loginBtn = document.getElementById("login-btn");
const logoutBtn = document.getElementById("logout-btn");
const modal = document.getElementById("login-modal");
const closeBtn = document.querySelector(".close");
const loginForm = document.getElementById("login-form");
const loginMessage = document.getElementById("login-message");

// Credenciais simples (em produção, use backend)
const validUsername = "admin";
const validPassword = "1234";

// Verificar se usuário está logado ao carregar página
window.addEventListener("load", function () {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  updateLoginState(isLoggedIn);
});

// Abrir modal de login
loginBtn.addEventListener("click", function () {
  modal.style.display = "block";
});

// Fechar modal
closeBtn.addEventListener("click", function () {
  modal.style.display = "none";
  loginForm.reset();
  loginMessage.textContent = "";
});

// Fechar modal clicando fora
window.addEventListener("click", function (event) {
  if (event.target === modal) {
    modal.style.display = "none";
    loginForm.reset();
    loginMessage.textContent = "";
  }
});

// Submeter formulário de login
loginForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (username === validUsername && password === validPassword) {
    localStorage.setItem("isLoggedIn", "true");
    updateLoginState(true);
    modal.style.display = "none";
    loginForm.reset();
    loginMessage.textContent = "";
    alert("Login realizado com sucesso!");
  } else {
    loginMessage.textContent = "Usuário ou senha incorretos.";
  }
});

// Logout
logoutBtn.addEventListener("click", function () {
  localStorage.setItem("isLoggedIn", "false");
  updateLoginState(false);
  alert("Logout realizado com sucesso!");
});

// Função para atualizar estado de login
function updateLoginState(isLoggedIn) {
  if (isLoggedIn) {
    loginBtn.style.display = "none";
    logoutBtn.style.display = "inline-block";
  } else {
    loginBtn.style.display = "inline-block";
    logoutBtn.style.display = "none";
  }
}

console.log("Site carregado com sucesso!");
