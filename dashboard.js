// Carregar informações do usuário logado
document.addEventListener('DOMContentLoaded', function() {
    loadUserInfo();
    initSidebar();
    initLogout();
});

// Função para carregar informações do usuário
function loadUserInfo() {
    const userDataString = sessionStorage.getItem('user');
    
    if (userDataString) {
        const userData = JSON.parse(userDataString);
        
        // Atualizar nome e cargo do usuário
        document.getElementById('userName').textContent = userData.nome || 'Usuário';
        document.getElementById('userRole').textContent = userData.nivel || 'Operador';
    } else {
        // Se não houver usuário logado, redirecionar para login
        window.location.href = 'login.html';
    }
}

// Função para inicializar comportamento da sidebar
function initSidebar() {
    const sidebar = document.getElementById('sidebar');
    const toggleBtn = document.getElementById('toggleSidebar');
    
    toggleBtn.addEventListener('click', function() {
        sidebar.classList.toggle('collapsed');
        
        // Salvar preferência no localStorage
        const isCollapsed = sidebar.classList.contains('collapsed');
        localStorage.setItem('sidebarCollapsed', isCollapsed);
    });
    
    // Restaurar estado da sidebar
    const savedState = localStorage.getItem('sidebarCollapsed');
    if (savedState === 'true') {
        sidebar.classList.add('collapsed');
    }
}

// Função para inicializar logout
function initLogout() {
    const btnLogout = document.getElementById('btnLogout');
    const logoutModal = document.getElementById('logoutModal');
    const closeModal = document.getElementById('closeModal');
    const cancelLogout = document.getElementById('cancelLogout');
    const confirmLogout = document.getElementById('confirmLogout');
    
    // Abrir modal de logout
    btnLogout.addEventListener('click', function() {
        logoutModal.classList.add('show');
    });
    
    // Fechar modal
    closeModal.addEventListener('click', function() {
        logoutModal.classList.remove('show');
    });
    
    cancelLogout.addEventListener('click', function() {
        logoutModal.classList.remove('show');
    });
    
    // Confirmar logout
    confirmLogout.addEventListener('click', function() {
        // Remover dados da sessão
        sessionStorage.removeItem('user');
        
        // Redirecionar para login
        window.location.href = 'login.html';
    });
    
    // Fechar modal ao clicar fora
    logoutModal.addEventListener('click', function(e) {
        if (e.target === logoutModal) {
            logoutModal.classList.remove('show');
        }
    });
}

// Função para atualizar estatísticas (simulação)
function updateStats() {
    // Em produção, isso seria uma chamada AJAX ao servidor
    const stats = {
        totalProdutos: 10,
        totalEntradas: 102,
        totalSaidas: 89,
        totalCriticos: 3
    };
    
    document.getElementById('totalProdutos').textContent = stats.totalProdutos;
    document.getElementById('totalEntradas').textContent = stats.totalEntradas;
    document.getElementById('totalSaidas').textContent = stats.totalSaidas;
    document.getElementById('totalCriticos').textContent = stats.totalCriticos;
}

// Executar atualização ao carregar
updateStats();
