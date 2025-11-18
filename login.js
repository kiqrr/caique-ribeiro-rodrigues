// Usuários de exemplo (em produção, isso viria do backend)
const validUsers = [
    { login: 'admin', senha: 'admin123', nome: 'Administrador do Sistema', nivel: 'administrador' },
    { login: 'joao.silva', senha: 'senha123', nome: 'João Silva', nivel: 'operador' },
    { login: 'maria.santos', senha: 'senha456', nome: 'Maria Santos', nivel: 'operador' },
    { login: 'carlos.oliveira', senha: 'senha789', nome: 'Carlos Oliveira', nivel: 'consulta' },
    { login: 'ana.costa', senha: 'senha321', nome: 'Ana Costa', nivel: 'operador' }
];

// Elementos do DOM
const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');
const eyeIcon = document.getElementById('eyeIcon');
const errorMessage = document.getElementById('errorMessage');
const successMessage = document.getElementById('successMessage');
const errorText = document.getElementById('errorText');
const loadingSpinner = document.getElementById('loadingSpinner');
const btnLogin = document.getElementById('btnLogin');
const usernameError = document.getElementById('usernameError');
const passwordError = document.getElementById('passwordError');

// Toggle para mostrar/ocultar senha
togglePassword.addEventListener('click', function() {
    const type = passwordInput.type === 'password' ? 'text' : 'password';
    passwordInput.type = type;
    
    if (type === 'text') {
        eyeIcon.classList.remove('fa-eye');
        eyeIcon.classList.add('fa-eye-slash');
    } else {
        eyeIcon.classList.remove('fa-eye-slash');
        eyeIcon.classList.add('fa-eye');
    }
});

// Limpar mensagens de erro ao digitar
usernameInput.addEventListener('input', function() {
    clearFieldError(usernameInput, usernameError);
    hideMessages();
});

passwordInput.addEventListener('input', function() {
    clearFieldError(passwordInput, passwordError);
    hideMessages();
});

// Função para limpar erro de campo específico
function clearFieldError(input, errorElement) {
    input.classList.remove('error-input');
    errorElement.textContent = '';
}

// Função para esconder mensagens
function hideMessages() {
    errorMessage.style.display = 'none';
    successMessage.style.display = 'none';
}

// Função para mostrar erro
function showError(message) {
    errorText.textContent = message;
    errorMessage.style.display = 'flex';
    successMessage.style.display = 'none';
}

// Função para mostrar sucesso
function showSuccess() {
    successMessage.style.display = 'flex';
    errorMessage.style.display = 'none';
}

// Função para validar campos
function validateFields() {
    let isValid = true;
    
    // Validar usuário
    if (usernameInput.value.trim() === '') {
        usernameInput.classList.add('error-input');
        usernameError.textContent = 'O campo usuário é obrigatório';
        isValid = false;
    } else if (usernameInput.value.trim().length < 3) {
        usernameInput.classList.add('error-input');
        usernameError.textContent = 'O usuário deve ter pelo menos 3 caracteres';
        isValid = false;
    }
    
    // Validar senha
    if (passwordInput.value === '') {
        passwordInput.classList.add('error-input');
        passwordError.textContent = 'O campo senha é obrigatório';
        isValid = false;
    } else if (passwordInput.value.length < 6) {
        passwordInput.classList.add('error-input');
        passwordError.textContent = 'A senha deve ter pelo menos 6 caracteres';
        isValid = false;
    }
    
    return isValid;
}

// Função para autenticar usuário
function authenticateUser(username, password) {
    const user = validUsers.find(u => u.login === username && u.senha === password);
    
    if (user) {
        return { success: true, user: user };
    } else {
        const userExists = validUsers.find(u => u.login === username);
        
        if (userExists) {
            return { success: false, message: 'Senha incorreta. Por favor, tente novamente.' };
        } else {
            return { success: false, message: 'Usuário não encontrado. Verifique suas credenciais.' };
        }
    }
}

// Event listener para o formulário
loginForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Limpar mensagens anteriores
    hideMessages();
    
    // Validar campos
    if (!validateFields()) {
        return;
    }
    
    // Obter valores
    const username = usernameInput.value.trim();
    const password = passwordInput.value;
    
    // Mostrar loading
    btnLogin.disabled = true;
    loadingSpinner.style.display = 'block';
    
    // Simular delay de autenticação (em produção seria uma chamada AJAX)
    setTimeout(() => {
        const result = authenticateUser(username, password);
        
        loadingSpinner.style.display = 'none';
        btnLogin.disabled = false;
        
        if (result.success) {
            // Login bem-sucedido
            showSuccess();
            
            // Salvar informações do usuário (opcional)
            sessionStorage.setItem('user', JSON.stringify(result.user));
            
            // Redirecionar após 2 segundos
            setTimeout(() => {
                window.location.href = 'dashboard.html'; // Página principal do sistema
            }, 2000);
        } else {
            // Login falhou
            showError(result.message);
            passwordInput.value = '';
            passwordInput.focus();
        }
    }, 1500);
});

// Focar no campo de usuário ao carregar a página
window.addEventListener('load', function() {
    usernameInput.focus();
});

// Adicionar efeito de Enter para navegar entre campos
usernameInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        passwordInput.focus();
    }
});
