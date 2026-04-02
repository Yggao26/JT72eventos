// SISTEMA DE AUTENTICAÇÃO

// Função de login
function login(username, password) {
  // Credenciais padrão (admin/admin)
  if (username === "admin" && password === "admin") {
    // Armazena a sessão do usuário
    const user = {
      id: 1,
      username: username,
      role: "administrador",
      loginTime: new Date().toISOString(),
    };

    localStorage.setItem("jt72_user", JSON.stringify(user));
    localStorage.setItem("jt72_authenticated", "true");

    return { success: true, message: "Login realizado com sucesso!" };
  } else {
    return {
      success: false,
      message: "Usuário ou senha incorretos!",
    };
  }
}

// Função de logout
function logout() {
  localStorage.removeItem("jt72_user");
  localStorage.removeItem("jt72_authenticated");
  window.location.href = "index.html";
}

// Verificar se usuário está autenticado
function isAuthenticated() {
  return localStorage.getItem("jt72_authenticated") === "true";
}

// Obter usuário atual
function getCurrentUser() {
  const user = localStorage.getItem("jt72_user");
  return user ? JSON.parse(user) : null;
}

// Formulário de login (login.html)
if (document.getElementById("loginForm")) {
  document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const result = login(username, password);

    if (result.success) {
      // Redireciona para o painel admin
      window.location.href = "admin.html";
    } else {
      // Mostra erro
      const errorDiv = document.getElementById("loginError");
      errorDiv.textContent = result.message;
      errorDiv.style.display = "block";
      document.getElementById("password").value = "";
    }
  });
}

// Proteger página do admin
if (
  window.location.pathname.includes("admin.html") ||
  document.querySelector(".admin-container")
) {
  if (!isAuthenticated()) {
    // Se não está autenticado, redireciona para login
    window.location.href = "login.html";
  } else {
    // Mostra o nome do usuário no header
    const user = getCurrentUser();
    const adminUserElement = document.getElementById("adminUser");
    if (adminUserElement && user) {
      adminUserElement.textContent = `Olá, ${user.username}!`;
    }

    // Configurar botão de logout
    const logoutBtn = document.getElementById("logout-admin-btn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", logout);
    }
  }
}

// Integrar login na página principal (index.html)
if (document.getElementById("login-btn")) {
  document.getElementById("login-btn").addEventListener("click", function () {
    if (isAuthenticated()) {
      // Se já está autenticado, vai para admin
      window.location.href = "admin.html";
    } else {
      // Caso contrário, vai para login
      window.location.href = "login.html";
    }
  });
}

if (document.getElementById("logout-btn")) {
  document.getElementById("logout-btn").addEventListener("click", logout);
  // Mostrar botão de logout se estiver autenticado
  if (isAuthenticated()) {
    document.getElementById("login-btn").style.display = "none";
    document.getElementById("logout-btn").style.display = "block";
  }
}
