// Dados simulados de movimentações (em produção viriam do banco de dados)
let movimentacoes = [
    {
        id: 1,
        tipo: 'entrada',
        dataMovimentacao: '2024-11-18T14:30:00',
        produto: 'Samsung Galaxy A54 5G 128GB',
        produtoId: 1,
        quantidade: 5,
        motivo: 'Compra de fornecedor',
        observacao: 'Nota fiscal 12345',
        responsavel: 'João Silva',
        responsavelId: 2
    },
    {
        id: 2,
        tipo: 'saida',
        dataMovimentacao: '2024-11-18T11:15:00',
        produto: 'Apple iPhone 15 128GB',
        produtoId: 2,
        quantidade: 2,
        motivo: 'Venda online',
        observacao: 'Pedido #1234',
        responsavel: 'Maria Santos',
        responsavelId: 3
    },
    {
        id: 3,
        tipo: 'entrada',
        dataMovimentacao: '2024-11-17T16:45:00',
        produto: 'Lenovo Tab M10 Plus',
        produtoId: 10,
        quantidade: 10,
        motivo: 'Reposição de estoque',
        observacao: '',
        responsavel: 'Ana Costa',
        responsavelId: 5
    },
    {
        id: 4,
        tipo: 'saida',
        dataMovimentacao: '2024-11-17T10:20:00',
        produto: 'MacBook Air M2 256GB',
        produtoId: 5,
        quantidade: 1,
        motivo: 'Venda no balcão',
        observacao: 'Cliente VIP',
        responsavel: 'Carlos Oliveira',
        responsavelId: 4
    },
    {
        id: 5,
        tipo: 'entrada',
        dataMovimentacao: '2024-11-16T09:00:00',
        produto: 'Samsung Galaxy Tab S9',
        produtoId: 6,
        quantidade: 8,
        motivo: 'Compra de fornecedor',
        observacao: 'Promoção Black Friday',
        responsavel: 'João Silva',
        responsavelId: 2
    }
];

// Elementos do DOM
const modalMovimentacao = document.getElementById('modalMovimentacao');
const formMovimentacao = document.getElementById('formMovimentacao');
const btnNovaEntrada = document.getElementById('btnNovaEntrada');
const btnNovaSaida = document.getElementById('btnNovaSaida');
const filtroTipo = document.getElementById('filtroTipo');
const filtroData = document.getElementById('filtroData');

let usuarioLogado = null;

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    carregarUsuario();
    carregarMovimentacoes();
    atualizarResumo();
    initEventListeners();
});

// Carregar informações do usuário
function carregarUsuario() {
    const userDataString = sessionStorage.getItem('user');
    
    if (userDataString) {
        usuarioLogado = JSON.parse(userDataString);
        document.getElementById('responsavelInfo').textContent = usuarioLogado.nome || 'Não identificado';
    } else {
        window.location.href = 'login.html';
    }
}

// Event Listeners
function initEventListeners() {
    // Botões de nova movimentação
    btnNovaEntrada.addEventListener('click', () => abrirModalMovimentacao('entrada'));
    btnNovaSaida.addEventListener('click', () => abrirModalMovimentacao('saida'));
    
    // Fechar modal
    document.getElementById('closeModalMovimentacao').addEventListener('click', fecharModal);
    document.getElementById('btnCancelar').addEventListener('click', fecharModal);
    
    // Submit do formulário
    formMovimentacao.addEventListener('submit', salvarMovimentacao);
    
    // Filtros
    filtroTipo.addEventListener('change', filtrarMovimentacoes);
    filtroData.addEventListener('change', filtrarMovimentacoes);
    
    // Fechar modal ao clicar fora
    modalMovimentacao.addEventListener('click', function(e) {
        if (e.target === modalMovimentacao) fecharModal();
    });
}

// Abrir modal de movimentação
function abrirModalMovimentacao(tipo) {
    const modalTitle = document.getElementById('modalTitle');
    const tipoInput = document.getElementById('tipoMovimentacao');
    
    if (tipo === 'entrada') {
        modalTitle.innerHTML = '<i class="fas fa-arrow-circle-down"></i> Nova Entrada de Estoque';
    } else {
        modalTitle.innerHTML = '<i class="fas fa-arrow-circle-up"></i> Nova Saída de Estoque';
    }
    
    tipoInput.value = tipo;
    formMovimentacao.reset();
    tipoInput.value = tipo; // Resetar remove o valor, então redefinir
    
    // Definir data/hora atual
    const agora = new Date();
    const dataFormatada = agora.toISOString().slice(0, 16);
    document.getElementById('dataMovimentacao').value = dataFormatada;
    
    limparErros();
    hideAlert();
    modalMovimentacao.classList.add('show');
}

// Salvar movimentação
function salvarMovimentacao(e) {
    e.preventDefault();
    
    limparErros();
    hideAlert();
    
    // Validar formulário
    if (!validarFormulario()) {
        return;
    }
    
    // Obter valores
    const tipo = document.getElementById('tipoMovimentacao').value;
    const produtoId = parseInt(document.getElementById('produto').value);
    const quantidade = parseInt(document.getElementById('quantidade').value);
    const dataMovimentacao = document.getElementById('dataMovimentacao').value;
    const motivo = document.getElementById('motivo').value.trim();
    const observacao = document.getElementById('observacao').value.trim();
    
    // Obter nome do produto
    const produtoSelect = document.getElementById('produto');
    const produtoNome = produtoSelect.options[produtoSelect.selectedIndex].text.split(' - ')[0];
    
    // Criar nova movimentação
    const novaMovimentacao = {
        id: movimentacoes.length > 0 ? Math.max(...movimentacoes.map(m => m.id)) + 1 : 1,
        tipo,
        dataMovimentacao,
        produto: produtoNome,
        produtoId,
        quantidade,
        motivo,
        observacao,
        responsavel: usuarioLogado.nome,
        responsavelId: usuarioLogado.id || 1
    };
    
    // Adicionar à lista
    movimentacoes.unshift(novaMovimentacao);
    
    // Mostrar mensagem de sucesso
    const tipoTexto = tipo === 'entrada' ? 'Entrada' : 'Saída';
    showAlert(`${tipoTexto} registrada com sucesso!`, 'success');
    
    // Recarregar lista e resumo
    carregarMovimentacoes();
    atualizarResumo();
    
    // Fechar modal após 1.5 segundos
    setTimeout(() => {
        fecharModal();
    }, 1500);
}

// Validar formulário
function validarFormulario() {
    let valido = true;
    
    const produto = document.getElementById('produto').value;
    const quantidade = parseInt(document.getElementById('quantidade').value);
    const dataMovimentacao = document.getElementById('dataMovimentacao').value;
    const motivo = document.getElementById('motivo').value.trim();
    
    // Validar produto
    if (!produto) {
        mostrarErro('produto', 'Selecione um produto');
        valido = false;
    }
    
    // Validar quantidade
    if (!quantidade || quantidade <= 0) {
        mostrarErro('quantidade', 'A quantidade deve ser maior que zero');
        valido = false;
    }
    
    // Validar data
    if (!dataMovimentacao) {
        mostrarErro('dataMovimentacao', 'Informe a data e hora da movimentação');
        valido = false;
    }
    
    // Validar motivo
    if (!motivo) {
        mostrarErro('motivo', 'O motivo é obrigatório');
        valido = false;
    }
    
    return valido;
}

// Mostrar erro em campo específico
function mostrarErro(campo, mensagem) {
    const input = document.getElementById(campo);
    const errorElement = document.getElementById(`error${campo.charAt(0).toUpperCase() + campo.slice(1)}`);
    
    input.classList.add('error');
    errorElement.textContent = mensagem;
}

// Limpar erros
function limparErros() {
    const inputs = formMovimentacao.querySelectorAll('input, select');
    inputs.forEach(input => input.classList.remove('error'));
    
    const errorMessages = formMovimentacao.querySelectorAll('.error-message');
    errorMessages.forEach(error => error.textContent = '');
}

// Mostrar alerta no modal
function showAlert(message, type) {
    const alertModal = document.getElementById('alertModal');
    alertModal.textContent = message;
    alertModal.className = `alert ${type}`;
    alertModal.style.display = 'flex';
}

// Esconder alerta
function hideAlert() {
    const alertModal = document.getElementById('alertModal');
    alertModal.style.display = 'none';
}

// Carregar e exibir movimentações
function carregarMovimentacoes() {
    const tbody = document.getElementById('movimentacoesTableBody');
    const totalMovimentacoes = document.getElementById('totalMovimentacoes');
    
    // Aplicar filtros
    let movimentacoesFiltradas = [...movimentacoes];
    
    const filtroTipoValue = filtroTipo.value;
    if (filtroTipoValue) {
        movimentacoesFiltradas = movimentacoesFiltradas.filter(m => m.tipo === filtroTipoValue);
    }
    
    const filtroDataValue = filtroData.value;
    if (filtroDataValue) {
        movimentacoesFiltradas = movimentacoesFiltradas.filter(m => 
            m.dataMovimentacao.startsWith(filtroDataValue)
        );
    }
    
    // Atualizar contador
    totalMovimentacoes.textContent = `${movimentacoesFiltradas.length} movimentaç${movimentacoesFiltradas.length !== 1 ? 'ões' : 'ão'}`;
    
    // Limpar tabela
    tbody.innerHTML = '';
    
    // Preencher tabela
    if (movimentacoesFiltradas.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="empty-state">
                    <i class="fas fa-inbox"></i>
                    <h3>Nenhuma movimentação encontrada</h3>
                    <p>Não há movimentações cadastradas ou nenhuma corresponde aos filtros aplicados.</p>
                </td>
            </tr>
        `;
        return;
    }
    
    movimentacoesFiltradas.forEach(movimentacao => {
        const tr = document.createElement('tr');
        const dataFormatada = formatarDataHora(movimentacao.dataMovimentacao);
        
        tr.innerHTML = `
            <td>
                <span class="badge-tipo ${movimentacao.tipo}">
                    <i class="fas fa-arrow-${movimentacao.tipo === 'entrada' ? 'down' : 'up'}"></i>
                    ${movimentacao.tipo === 'entrada' ? 'Entrada' : 'Saída'}
                </span>
            </td>
            <td>${dataFormatada}</td>
            <td>${movimentacao.produto}</td>
            <td><strong>${movimentacao.quantidade}</strong></td>
            <td>${movimentacao.motivo}</td>
            <td>${movimentacao.responsavel}</td>
            <td>${movimentacao.observacao || '-'}</td>
        `;
        tbody.appendChild(tr);
    });
}

// Filtrar movimentações
function filtrarMovimentacoes() {
    carregarMovimentacoes();
}

// Atualizar resumo do mês
function atualizarResumo() {
    const agora = new Date();
    const mesAtual = agora.getMonth();
    const anoAtual = agora.getFullYear();
    
    // Filtrar movimentações do mês atual
    const movimentacoesMes = movimentacoes.filter(m => {
        const data = new Date(m.dataMovimentacao);
        return data.getMonth() === mesAtual && data.getFullYear() === anoAtual;
    });
    
    // Calcular totais
    const entradas = movimentacoesMes.filter(m => m.tipo === 'entrada');
    const saidas = movimentacoesMes.filter(m => m.tipo === 'saida');
    
    const totalEntradas = entradas.reduce((acc, m) => acc + m.quantidade, 0);
    const totalSaidas = saidas.reduce((acc, m) => acc + m.quantidade, 0);
    const saldo = totalEntradas - totalSaidas;
    
    // Atualizar elementos
    document.getElementById('totalEntradasMes').textContent = totalEntradas;
    document.getElementById('totalSaidasMes').textContent = totalSaidas;
    
    const saldoElement = document.getElementById('saldoMes');
    saldoElement.textContent = (saldo >= 0 ? '+' : '') + saldo;
    saldoElement.className = 'summary-number ' + (saldo >= 0 ? 'positive' : 'negative');
}

// Formatar data e hora
function formatarDataHora(dataString) {
    const data = new Date(dataString);
    
    const dia = String(data.getDate()).padStart(2, '0');
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    const ano = data.getFullYear();
    const hora = String(data.getHours()).padStart(2, '0');
    const minuto = String(data.getMinutes()).padStart(2, '0');
    
    return `${dia}/${mes}/${ano} ${hora}:${minuto}`;
}

// Fechar modal
function fecharModal() {
    modalMovimentacao.classList.remove('show');
    formMovimentacao.reset();
    limparErros();
    hideAlert();
}
