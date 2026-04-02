// SISTEMA DE PAINEL ADMINISTRATIVO

// Dados simulados (em produção seria um banco de dados)
let dados = {
  eventos: [
    {
      id: 1,
      nome: "Workshop de Manutenção de Motos",
      data: "2026-04-15",
      horario: "14:00",
      local: "São Paulo - SP",
      vagas: 50,
      inscritos: 38,
      status: "Ativo",
      descricao: "Curso prático de revisão, troca de óleo, freios e ajustes",
    },
    {
      id: 2,
      nome: "Rally de Motociclistas",
      data: "2026-04-22",
      horario: "10:00",
      local: "Rio de Janeiro - RJ",
      vagas: 100,
      inscritos: 87,
      status: "Ativo",
      descricao: "Trilha off-road de 80 km com paradas técnicas",
    },
    {
      id: 3,
      nome: "Campeonato de Customização",
      data: "2026-05-10",
      horario: "09:00",
      local: "Belo Horizonte - MG",
      vagas: 75,
      inscritos: 45,
      status: "Agendado",
      descricao: "Competição de customização de motos",
    },
  ],
  usuarios: [
    {
      id: 1,
      nome: "Carlos Mendes",
      email: "carlos@email.com",
      telefone: "(11) 98765-4321",
      dataCadastro: "2026-01-15",
      status: "Ativo",
      inscricoes: 2,
    },
    {
      id: 2,
      nome: "Ana Silva",
      email: "ana@email.com",
      telefone: "(21) 99876-5432",
      dataCadastro: "2026-02-20",
      status: "Ativo",
      inscricoes: 3,
    },
    {
      id: 3,
      nome: "Pedro Oliveira",
      email: "pedro@email.com",
      telefone: "(31) 97654-3210",
      dataCadastro: "2026-02-28",
      status: "Ativo",
      inscricoes: 1,
    },
    {
      id: 4,
      nome: "Mariana Costa",
      email: "mariana@email.com",
      telefone: "(85) 98765-1234",
      dataCadastro: "2026-03-05",
      status: "Inativo",
      inscricoes: 0,
    },
  ],
};

// Carregar dados do localStorage
function carregarDados() {
  const dadosSalvos = localStorage.getItem("jt72_admin_dados");
  if (dadosSalvos) {
    dados = JSON.parse(dadosSalvos);
  }
}

// Salvar dados no localStorage
function salvarDados() {
  localStorage.setItem("jt72_admin_dados", JSON.stringify(dados));
}

// Inicializar quando documento carrega
document.addEventListener("DOMContentLoaded", function () {
  carregarDados();

  // Sistema de navegação do menu
  const menuItems = document.querySelectorAll(".menu-item");
  menuItems.forEach((item) => {
    item.addEventListener("click", function (e) {
      e.preventDefault();

      // Remove ativo de todos
      menuItems.forEach((i) => i.classList.remove("active"));
      document.querySelectorAll(".admin-section").forEach((s) => {
        s.classList.remove("active");
      });

      // Ativa o clicado
      this.classList.add("active");
      const sectionId = this.getAttribute("data-section");
      document.getElementById(sectionId).classList.add("active");

      // Carrega dados da seção específica
      if (sectionId === "eventos") {
        carregarListaEventos();
      } else if (sectionId === "usuarios") {
        carregarListaUsuarios();
      } else if (sectionId === "relatorios") {
        carregarRelatorios();
      } else if (sectionId === "dashboard") {
        atualizarDashboard();
      }
    });
  });

  // Atualizar dashboard na inicialização
  atualizarDashboard();

  // Formulário de criar evento
  const formCriarEvento = document.getElementById("criarEventoForm");
  if (formCriarEvento) {
    formCriarEvento.addEventListener("submit", function (e) {
      e.preventDefault();

      const novoEvento = {
        id: dados.eventos.length + 1,
        nome: document.getElementById("nomeEvento").value,
        data: document.getElementById("dataEvento").value,
        horario: document.getElementById("horarioEvento").value,
        local: document.getElementById("localEvento").value,
        vagas: parseInt(document.getElementById("vagas").value),
        inscritos: 0,
        status: "Agendado",
        descricao: document.getElementById("descricaoEvento").value,
      };

      dados.eventos.push(novoEvento);
      salvarDados();

      // Mostra mensagem de sucesso
      const successMsg = document.getElementById("successMessage");
      successMsg.textContent = `✓ Evento "${novoEvento.nome}" criado com sucesso!`;
      successMsg.style.display = "block";

      // Limpar formulário
      formCriarEvento.reset();

      // Ocultar mensagem após 3 segundos
      setTimeout(() => {
        successMsg.style.display = "none";
      }, 3000);
    });
  }

  // Busca de eventos
  const searchEventos = document.getElementById("searchEventos");
  if (searchEventos) {
    searchEventos.addEventListener("input", carregarListaEventos);
  }

  // Busca de usuários
  const searchUsuarios = document.getElementById("searchUsuarios");
  if (searchUsuarios) {
    searchUsuarios.addEventListener("input", carregarListaUsuarios);
  }
});

// Atualizar Dashboard
function atualizarDashboard() {
  const eventosAtivos = dados.eventos.filter(
    (e) => e.status === "Ativo",
  ).length;
  const totalInscricoes = dados.eventos.reduce(
    (sum, e) => sum + e.inscritos,
    0,
  );
  const inscricoesPendentes = dados.eventos.reduce(
    (sum, e) => sum + (e.vagas - e.inscritos),
    0,
  );

  document.getElementById("totalEventos").textContent = dados.eventos.length;
  document.getElementById("totalUsuarios").textContent = dados.usuarios.length;
  document.getElementById("eventosAtivos").textContent = eventosAtivos;
  document.getElementById("inscricoesPendentes").textContent =
    inscricoesPendentes;
}

// Carregar lista de eventos
function carregarListaEventos() {
  const searchTerm =
    document.getElementById("searchEventos")?.value.toLowerCase() || "";
  const eventosFiltrados = dados.eventos.filter(
    (e) =>
      e.nome.toLowerCase().includes(searchTerm) ||
      e.local.toLowerCase().includes(searchTerm),
  );

  const eventosList = document.getElementById("eventosList");
  eventosList.innerHTML = "";

  if (eventosFiltrados.length === 0) {
    eventosList.innerHTML = "<p>Nenhum evento encontrado.</p>";
    return;
  }

  eventosFiltrados.forEach((evento) => {
    const percentualOcupacao = (
      (evento.inscritos / evento.vagas) *
      100
    ).toFixed(1);
    const html = `
      <div class="evento-item">
        <div class="evento-info">
          <h3>${evento.nome}</h3>
          <p><strong>Data:</strong> ${evento.data} às ${evento.horario}</p>
          <p><strong>Local:</strong> ${evento.local}</p>
          <p><strong>Status:</strong> <span class="status-${evento.status.toLowerCase()}">${evento.status}</span></p>
          <p><strong>Ocupação:</strong> ${evento.inscritos}/${evento.vagas} (${percentualOcupacao}%)</p>
          <p><strong>Descrição:</strong> ${evento.descricao}</p>
        </div>
        <div class="evento-acoes">
          <button class="btn-secondary btn-pequeno" onclick="editarEvento(${evento.id})">✎ Editar</button>
          <button class="btn-secondary btn-pequeno" onclick="visualizarInscricoes(${evento.id})">👥 Inscrições</button>
          <button class="btn-delete btn-pequeno" onclick="deletarEvento(${evento.id})">🗑 Deletar</button>
        </div>
      </div>
    `;
    eventosList.innerHTML += html;
  });
}

// Carregar lista de usuários
function carregarListaUsuarios() {
  const searchTerm =
    document.getElementById("searchUsuarios")?.value.toLowerCase() || "";
  const usuariosFiltrados = dados.usuarios.filter(
    (u) =>
      u.nome.toLowerCase().includes(searchTerm) ||
      u.email.toLowerCase().includes(searchTerm),
  );

  const tableBody = document.getElementById("usuariosTableBody");
  tableBody.innerHTML = "";

  if (usuariosFiltrados.length === 0) {
    tableBody.innerHTML =
      '<tr><td colspan="7">Nenhum usuário encontrado.</td></tr>';
    return;
  }

  usuariosFiltrados.forEach((usuario) => {
    const row = `
      <tr>
        <td>${usuario.id}</td>
        <td>${usuario.nome}</td>
        <td>${usuario.email}</td>
        <td>${usuario.telefone}</td>
        <td>${usuario.dataCadastro}</td>
        <td><span class="status-${usuario.status.toLowerCase()}">${usuario.status}</span></td>
        <td>
          <button class="btn-secondary btn-pequeno" onclick="visualizarUsuario(${usuario.id})">Ver</button>
          <button class="btn-delete btn-pequeno" onclick="deletarUsuario(${usuario.id})">Deletar</button>
        </td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
}

// Carregar relatórios
function carregarRelatorios() {
  const totalInscricoes = dados.eventos.reduce(
    (sum, e) => sum + e.inscritos,
    0,
  );

  // Calcular taxa de confirmação (simulado)
  const taxaConfirmacao = "78%";
  const taxaCancelamento = "22%";

  document.getElementById("totalInscricoes").textContent = totalInscricoes;
  document.getElementById("taxaConfirmacao").textContent = taxaConfirmacao;
  document.getElementById("taxaCancelamento").textContent = taxaCancelamento;

  // Eventos mais populares
  const eventosMaisPopulares = [...dados.eventos]
    .sort((a, b) => b.inscritos - a.inscritos)
    .slice(0, 5);

  const listaMaisPopulares = document.getElementById("eventosMaisPopulares");
  listaMaisPopulares.innerHTML = "";

  eventosMaisPopulares.forEach((evento) => {
    const li = document.createElement("li");
    li.textContent = `${evento.nome} - ${evento.inscritos} inscritos`;
    listaMaisPopulares.appendChild(li);
  });
}

// Funções de ação
function editarEvento(id) {
  alert("Funcionalidade de edição em desenvolvimento!");
}

function visualizarInscricoes(id) {
  const evento = dados.eventos.find((e) => e.id === id);
  if (evento) {
    alert(
      `Inscrições em "${evento.nome}":\n\nTotal: ${evento.inscritos}/${evento.vagas}`,
    );
  }
}

function deletarEvento(id) {
  if (confirm("Tem certeza que deseja deletar este evento?")) {
    dados.eventos = dados.eventos.filter((e) => e.id !== id);
    salvarDados();
    carregarListaEventos();
    atualizarDashboard();
    alert("Evento deletado com sucesso!");
  }
}

function visualizarUsuario(id) {
  const usuario = dados.usuarios.find((u) => u.id === id);
  if (usuario) {
    alert(`
      Nome: ${usuario.nome}
      Email: ${usuario.email}
      Telefone: ${usuario.telefone}
      Data de Cadastro: ${usuario.dataCadastro}
      Status: ${usuario.status}
      Inscrições: ${usuario.inscricoes}
    `);
  }
}

function deletarUsuario(id) {
  if (confirm("Tem certeza que deseja deletar este usuário?")) {
    dados.usuarios = dados.usuarios.filter((u) => u.id !== id);
    salvarDados();
    carregarListaUsuarios();
    atualizarDashboard();
    alert("Usuário deletado com sucesso!");
  }
}
