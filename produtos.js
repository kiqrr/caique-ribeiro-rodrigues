// Dados simulados de produtos (em produção viriam do banco de dados)
let produtos = [
    {
        id: 1,
        codigo: 'SM-A54-5G-128GB',
        nome: 'Samsung Galaxy A54 5G 128GB',
        descricao: 'Smartphone Samsung Galaxy A54 5G, 128GB de armazenamento, 8GB RAM, Tela 6.4 polegadas',
        categoria: 'smartphone',
        precoCusto: 1599.00,
        precoVenda: 1999.00,
        estoqueAtual: 15,
        estoqueMinimo: 5,
        fornecedor: 1,
        fornecedorNome: 'Samsung'
    },
    {
        id: 2,
        codigo: 'IPHONE-15-128GB',
        nome: 'Apple iPhone 15 128GB',
        descricao: 'iPhone 15 com chip A16 Bionic, câmera de 48MP, 128GB de armazenamento',
        categoria: 'smartphone',
        precoCusto: 4500.00,
        precoVenda: 5499.00,
        estoqueAtual: 8,
        estoqueMinimo: 3,
        fornecedor: 2,
        fornecedorNome: 'Apple'
    },
    {
        id: 3,
        codigo: 'MOTO-G84-5G',
        nome: 'Motorola Moto G84 5G',
        descricao: 'Smartphone Motorola Moto G84 5G, 256GB, 12GB RAM',
        categoria: 'smartphone',
        precoCusto: 1299.00,
        precoVenda: 1699.00,
        estoqueAtual: 12,
        estoqueMinimo: 5,
        fornecedor: 3,
        fornecedorNome: 'Motorola'
    },
    {
        id: 4,
        codigo: 'LENOVO-IP3-I5',
        nome: 'Lenovo IdeaPad 3i i5',
        descricao: 'Notebook Lenovo IdeaPad 3i Intel Core i5, 8GB RAM, SSD 256GB',
        categoria: 'notebook',
        precoCusto: 2800.00,
        precoVenda: 3499.00,
        estoqueAtual: 6,
        estoqueMinimo: 3,
        fornecedor: 5,
        fornecedorNome: 'Lenovo'
    },
    {
        id: 5,
        codigo: 'MACBOOK-AIR-M2',
        nome: 'MacBook Air M2 256GB',
        descricao: 'MacBook Air com chip M2, 8GB RAM, SSD 256GB',
        categoria: 'notebook',
        precoCusto: 7800.00,
        precoVenda: 9999.00,
        estoqueAtual: 4,
        estoqueMinimo: 2,
        fornecedor: 2,
        fornecedorNome: 'Apple'
    },
    {
        id: 6,
        codigo: 'GALAXY-TAB-S9',
        nome: 'Samsung Galaxy Tab S9',
        descricao: 'Tablet Samsung Galaxy Tab S9, 128GB, 8GB RAM',
        categoria: 'tablet',
        precoCusto: 2100.00,
        precoVenda: 2799.00,
        estoqueAtual: 10,
        estoqueMinimo: 4,
        fornecedor: 1,
        fornecedorNome: 'Samsung'
    },
    {
        id: 7,
        codigo: 'IPAD-10-GER',
        nome: 'Apple iPad 10ª Geração',
        descricao: 'iPad 10ª geração, chip A14 Bionic, 64GB',
        categoria: 'tablet',
        precoCusto: 2600.00,
        precoVenda: 3299.00,
        estoqueAtual: 7,
        estoqueMinimo: 3,
        fornecedor: 2,
        fornecedorNome: 'Apple'
    },
    {
        id: 8,
        codigo: 'LG-SMART-TV-55',
        nome: 'LG Smart TV 55" 4K',
        descricao: 'Smart TV LG 55 polegadas, 4K UHD, WebOS',
        categoria: 'smart_tv',
        precoCusto: 2200.00,
        precoVenda: 2899.00,
        estoqueAtual: 5,
        estoqueMinimo: 2,
        fornecedor: 4,
        fornecedorNome: 'LG'
    },
    {
        id: 9,
        codigo: 'SAMSUNG-TV-65-QLED',
        nome: 'Samsung Smart TV 65" QLED',
        descricao: 'Smart TV Samsung QLED 65 polegadas, 4K',
        categoria: 'smart_tv',
        precoCusto: 3800.00,
        precoVenda: 4999.00,
        estoqueAtual: 3,
        estoqueMinimo: 2,
        fornecedor: 1,
        fornecedorNome: 'Samsung'
    },
    {
        id: 10,
        codigo: 'LENOVO-TAB-M10',
        nome: 'Lenovo Tab M10 Plus',
        descricao: 'Tablet Lenovo Tab M10 Plus, 128GB, 4GB RAM',
        categoria: 'tablet',
        precoCusto: 899.00,
        precoVenda: 1299.00,
        estoqueAtual: 18,
        estoqueMinimo: 6,
        fornecedor: 5,
        fornecedorNome: 'Lenovo'
    }
];

let produtoEditando = null;
let produtoExcluindo = null;

// Elementos do DOM
const modalProduto = document.getElementById('modalProduto');
const modalExcluir = document.getElementById('modalExcluir');
const formProduto = document.getElementById('formProduto');
const btnNovoProduto = document.getElementById('btnNovoProduto');
const searchInput = document.getElementById('searchInput');

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    carregarProdutos();
    initEventListeners();
});

// Event Listeners
function initEventListeners() {
    // Novo Produto
    btnNovoProduto.addEventListener('click', abrirModalNovo);
    
    // Fechar modais
    document.getElementById('closeModalProduto').addEventListener('click', fecharModalProduto);
    document.getElementById('btnCancelar').addEventListener('click', fecharModalProduto);
    document.getElementById('closeModalExcluir').addEventListener('click', fecharModalExcluir);
    document.getElementById('btnCancelarExclusao').addEventListener('click', fecharModalExcluir);
    
    // Submit do formulário
    formProduto.addEventListener('submit', salvarProduto);
    
    // Confirmar exclusão
    document.getElementById('btnConfirmarExclusao').addEventListener('click', confirmarExclusao);
    
    // Busca
    searchInput.addEventListener('input', filtrarProdutos);
    
    // Fechar modal ao clicar fora
    modalProduto.addEventListener('click', function(e) {
        if (e.target === modalProduto) fecharModalProduto();
    });
    
    modalExcluir.addEventListener('click', function(e) {
        if (e.target === modalExcluir) fecharModalExcluir();
    });
}

// Carregar e exibir produtos
function carregarProdutos(filtro = '') {
    const tbody = document.getElementById('produtosTableBody');
    const totalProdutos = document.getElementById('totalProdutos');
    
    let produtosFiltrados = produtos;
    
    // Aplicar filtro se houver
    if (filtro) {
        produtosFiltrados = produtos.filter(p => 
            p.nome.toLowerCase().includes(filtro.toLowerCase()) ||
            p.codigo.toLowerCase().includes(filtro.toLowerCase()) ||
            p.categoria.toLowerCase().includes(filtro.toLowerCase())
        );
    }
    
    // Atualizar contador
    totalProdutos.textContent = `${produtosFiltrados.length} produto${produtosFiltrados.length !== 1 ? 's' : ''} cadastrado${produtosFiltrados.length !== 1 ? 's' : ''}`;
    
    // Limpar tabela
    tbody.innerHTML = '';
    
    // Preencher tabela
    if (produtosFiltrados.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="8" class="empty-state">
                    <i class="fas fa-inbox"></i>
                    <h3>Nenhum produto encontrado</h3>
                    <p>Não há produtos cadastrados ou nenhum corresponde à sua busca.</p>
                </td>
            </tr>
        `;
        return;
    }
    
    produtosFiltrados.forEach(produto => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${produto.codigo}</td>
            <td>${produto.nome}</td>
            <td><span class="badge-categoria ${produto.categoria}">${formatarCategoria(produto.categoria)}</span></td>
            <td>R$ ${produto.precoCusto.toFixed(2)}</td>
            <td>R$ ${produto.precoVenda.toFixed(2)}</td>
            <td>${produto.estoqueAtual}</td>
            <td>${produto.fornecedorNome}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-icon btn-edit" onclick="editarProduto(${produto.id})" title="Editar">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-icon btn-delete" onclick="abrirModalExcluir(${produto.id})" title="Excluir">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Filtrar produtos
function filtrarProdutos() {
    const filtro = searchInput.value;
    carregarProdutos(filtro);
}

// Formatar categoria
function formatarCategoria(categoria) {
    const categorias = {
        'smartphone': 'Smartphone',
        'notebook': 'Notebook',
        'tablet': 'Tablet',
        'smart_tv': 'Smart TV',
        'outros': 'Outros'
    };
    return categorias[categoria] || categoria;
}

// Abrir modal para novo produto
function abrirModalNovo() {
    produtoEditando = null;
    document.getElementById('modalTitle').innerHTML = '<i class="fas fa-plus-circle"></i> Novo Produto';
    formProduto.reset();
    limparErros();
    hideAlert();
    modalProduto.classList.add('show');
}

// Editar produto
function editarProduto(id) {
    const produto = produtos.find(p => p.id === id);
    
    if (!produto) return;
    
    produtoEditando = produto;
    
    document.getElementById('modalTitle').innerHTML = '<i class="fas fa-edit"></i> Editar Produto';
    document.getElementById('produtoId').value = produto.id;
    document.getElementById('codigo').value = produto.codigo;
    document.getElementById('nome').value = produto.nome;
    document.getElementById('descricao').value = produto.descricao || '';
    document.getElementById('categoria').value = produto.categoria;
    document.getElementById('precoCusto').value = produto.precoCusto;
    document.getElementById('precoVenda').value = produto.precoVenda;
    document.getElementById('estoqueAtual').value = produto.estoqueAtual;
    document.getElementById('estoqueMinimo').value = produto.estoqueMinimo;
    document.getElementById('fornecedor').value = produto.fornecedor;
    
    limparErros();
    hideAlert();
    modalProduto.classList.add('show');
}

// Salvar produto
function salvarProduto(e) {
    e.preventDefault();
    
    limparErros();
    hideAlert();
    
    // Validar campos
    if (!validarFormulario()) {
        return;
    }
    
    // Obter valores
    const codigo = document.getElementById('codigo').value.trim();
    const nome = document.getElementById('nome').value.trim();
    const descricao = document.getElementById('descricao').value.trim();
    const categoria = document.getElementById('categoria').value;
    const precoCusto = parseFloat(document.getElementById('precoCusto').value);
    const precoVenda = parseFloat(document.getElementById('precoVenda').value);
    const estoqueAtual = parseInt(document.getElementById('estoqueAtual').value) || 0;
    const estoqueMinimo = parseInt(document.getElementById('estoqueMinimo').value);
    const fornecedor = parseInt(document.getElementById('fornecedor').value);
    
    // Obter nome do fornecedor
    const fornecedorSelect = document.getElementById('fornecedor');
    const fornecedorNome = fornecedorSelect.options[fornecedorSelect.selectedIndex].text;
    
    if (produtoEditando) {
        // Atualizar produto existente
        const index = produtos.findIndex(p => p.id === produtoEditando.id);
        produtos[index] = {
            ...produtos[index],
            codigo,
            nome,
            descricao,
            categoria,
            precoCusto,
            precoVenda,
            estoqueAtual,
            estoqueMinimo,
            fornecedor,
            fornecedorNome
        };
        
        showAlert('Produto atualizado com sucesso!', 'success');
    } else {
        // Criar novo produto
        const novoProduto = {
            id: produtos.length > 0 ? Math.max(...produtos.map(p => p.id)) + 1 : 1,
            codigo,
            nome,
            descricao,
            categoria,
            precoCusto,
            precoVenda,
            estoqueAtual,
            estoqueMinimo,
            fornecedor,
            fornecedorNome
        };
        
        produtos.push(novoProduto);
        showAlert('Produto cadastrado com sucesso!', 'success');
    }
    
    // Recarregar lista
    carregarProdutos();
    
    // Fechar modal após 1 segundo
    setTimeout(() => {
        fecharModalProduto();
    }, 1500);
}

// Validar formulário
function validarFormulario() {
    let valido = true;
    
    const codigo = document.getElementById('codigo').value.trim();
    const nome = document.getElementById('nome').value.trim();
    const categoria = document.getElementById('categoria').value;
    const precoCusto = parseFloat(document.getElementById('precoCusto').value);
    const precoVenda = parseFloat(document.getElementById('precoVenda').value);
    const estoqueMinimo = parseInt(document.getElementById('estoqueMinimo').value);
    const fornecedor = document.getElementById('fornecedor').value;
    
    // Validar código
    if (!codigo) {
        mostrarErro('codigo', 'O código é obrigatório');
        valido = false;
    } else {
        // Verificar se o código já existe (exceto no modo edição)
        const codigoExiste = produtos.some(p => 
            p.codigo === codigo && (!produtoEditando || p.id !== produtoEditando.id)
        );
        
        if (codigoExiste) {
            mostrarErro('codigo', 'Este código já está cadastrado');
            valido = false;
        }
    }
    
    // Validar nome
    if (!nome) {
        mostrarErro('nome', 'O nome é obrigatório');
        valido = false;
    }
    
    // Validar categoria
    if (!categoria) {
        mostrarErro('categoria', 'Selecione uma categoria');
        valido = false;
    }
    
    // Validar preço de custo
    if (!precoCusto || precoCusto <= 0) {
        mostrarErro('precoCusto', 'Informe um preço de custo válido');
        valido = false;
    }
    
    // Validar preço de venda
    if (!precoVenda || precoVenda <= 0) {
        mostrarErro('precoVenda', 'Informe um preço de venda válido');
        valido = false;
    } else if (precoVenda < precoCusto) {
        mostrarErro('precoVenda', 'O preço de venda deve ser maior que o preço de custo');
        valido = false;
    }
    
    // Validar estoque mínimo
    if (!estoqueMinimo || estoqueMinimo < 1) {
        mostrarErro('estoqueMinimo', 'O estoque mínimo deve ser pelo menos 1');
        valido = false;
    }
    
    // Validar fornecedor
    if (!fornecedor) {
        mostrarErro('fornecedor', 'Selecione um fornecedor');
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
    const inputs = formProduto.querySelectorAll('input, select');
    inputs.forEach(input => input.classList.remove('error'));
    
    const errorMessages = formProduto.querySelectorAll('.error-message');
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

// Abrir modal de exclusão
function abrirModalExcluir(id) {
    const produto = produtos.find(p => p.id === id);
    
    if (!produto) return;
    
    produtoExcluindo = produto;
    document.getElementById('produtoExcluirNome').textContent = produto.nome;
    modalExcluir.classList.add('show');
}

// Confirmar exclusão
function confirmarExclusao() {
    if (!produtoExcluindo) return;
    
    // Remover produto da lista
    produtos = produtos.filter(p => p.id !== produtoExcluindo.id);
    
    // Recarregar lista
    carregarProdutos();
    
    // Fechar modal
    fecharModalExcluir();
    
    // Resetar variável
    produtoExcluindo = null;
}

// Fechar modais
function fecharModalProduto() {
    modalProduto.classList.remove('show');
    formProduto.reset();
    limparErros();
    hideAlert();
    produtoEditando = null;
}

function fecharModalExcluir() {
    modalExcluir.classList.remove('show');
    produtoExcluindo = null;
}
