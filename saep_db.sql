-- ============================================
-- SCRIPT DE CRIAÇÃO E POPULAÇÃO DO BANCO DE DADOS
-- Sistema de Gerenciamento de Estoque
-- Nome do Banco: saep_db
-- ============================================

-- Criar o banco de dados
DROP DATABASE IF EXISTS saep_db;
CREATE DATABASE saep_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE saep_db;

-- ============================================
-- CRIAÇÃO DAS TABELAS
-- ============================================

-- Tabela: USUARIO
CREATE TABLE usuario (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    login VARCHAR(50) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL,
    nivel_acesso ENUM('administrador', 'operador', 'consulta') NOT NULL DEFAULT 'consulta',
    email VARCHAR(100) NOT NULL UNIQUE,
    data_cadastro DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_login (login),
    INDEX idx_nivel_acesso (nivel_acesso)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabela: FORNECEDOR
CREATE TABLE fornecedor (
    id_fornecedor INT AUTO_INCREMENT PRIMARY KEY,
    razao_social VARCHAR(150) NOT NULL,
    nome_fantasia VARCHAR(100),
    cnpj VARCHAR(18) NOT NULL UNIQUE,
    telefone VARCHAR(20) NOT NULL,
    email VARCHAR(100) NOT NULL,
    endereco VARCHAR(255),
    data_cadastro DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_cnpj (cnpj)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabela: PRODUTO
CREATE TABLE produto (
    id_produto INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(50) NOT NULL UNIQUE,
    nome VARCHAR(150) NOT NULL,
    descricao TEXT,
    categoria ENUM('smartphone', 'notebook', 'tablet', 'smart_tv', 'outros') NOT NULL,
    preco_custo DECIMAL(10, 2) NOT NULL,
    preco_venda DECIMAL(10, 2) NOT NULL,
    estoque_atual INT NOT NULL DEFAULT 0,
    estoque_minimo INT NOT NULL DEFAULT 5,
    id_fornecedor INT NOT NULL,
    data_cadastro DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_fornecedor) REFERENCES fornecedor(id_fornecedor),
    INDEX idx_codigo (codigo),
    INDEX idx_categoria (categoria),
    INDEX idx_estoque_minimo (estoque_minimo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabela: MOVIMENTACAO
CREATE TABLE movimentacao (
    id_movimentacao INT AUTO_INCREMENT PRIMARY KEY,
    tipo_movimentacao ENUM('entrada', 'saida') NOT NULL,
    quantidade INT NOT NULL,
    data_movimentacao DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    motivo VARCHAR(255) NOT NULL,
    observacao TEXT,
    id_produto INT NOT NULL,
    id_usuario INT NOT NULL,
    FOREIGN KEY (id_produto) REFERENCES produto(id_produto),
    FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario),
    INDEX idx_tipo_movimentacao (tipo_movimentacao),
    INDEX idx_data_movimentacao (data_movimentacao)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabela: ALERTA_ESTOQUE
CREATE TABLE alerta_estoque (
    id_alerta INT AUTO_INCREMENT PRIMARY KEY,
    data_geracao DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    status ENUM('pendente', 'visualizado', 'resolvido') NOT NULL DEFAULT 'pendente',
    mensagem VARCHAR(255) NOT NULL,
    id_produto INT NOT NULL,
    FOREIGN KEY (id_produto) REFERENCES produto(id_produto),
    INDEX idx_status (status),
    INDEX idx_data_geracao (data_geracao)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- POPULAÇÃO DAS TABELAS COM DADOS DE EXEMPLO
-- ============================================

-- Inserir usuários
INSERT INTO usuario (nome, login, senha, nivel_acesso, email) VALUES
('Administrador do Sistema', 'admin', SHA2('admin123', 256), 'administrador', 'admin@saep.com.br'),
('João Silva Operador', 'joao.silva', SHA2('senha123', 256), 'operador', 'joao.silva@saep.com.br'),
('Maria Santos Operadora', 'maria.santos', SHA2('senha456', 256), 'operador', 'maria.santos@saep.com.br'),
('Carlos Oliveira Consulta', 'carlos.oliveira', SHA2('senha789', 256), 'consulta', 'carlos.oliveira@saep.com.br'),
('Ana Costa Operadora', 'ana.costa', SHA2('senha321', 256), 'operador', 'ana.costa@saep.com.br');

-- Inserir fornecedores
INSERT INTO fornecedor (razao_social, nome_fantasia, cnpj, telefone, email, endereco) VALUES
('Samsung Eletrônica da Amazônia Ltda', 'Samsung', '00.280.273/0001-37', '(11) 3003-7200', 'contato@samsung.com.br', 'Av. das Nações Unidas, 14401 - São Paulo, SP'),
('Apple Computer Brasil Ltda', 'Apple', '00.623.904/0001-73', '(11) 4003-2676', 'suporte@apple.com.br', 'Av. Paulista, 1230 - São Paulo, SP'),
('Motorola Mobility Comércio de Produtos Eletrônicos Ltda', 'Motorola', '04.310.662/0001-16', '(11) 4004-5465', 'vendas@motorola.com.br', 'Av. Chedid Jafet, 222 - São Paulo, SP'),
('LG Electronics do Brasil Ltda', 'LG', '01.166.372/0001-55', '(11) 3003-5454', 'comercial@lg.com.br', 'Rua Dr. Renato Paes de Barros, 1017 - São Paulo, SP'),
('Lenovo Tecnologia (Brasil) Ltda', 'Lenovo', '07.275.900/0001-43', '(11) 4004-0592', 'info@lenovo.com.br', 'Av. Eng. Luiz Carlos Berrini, 1500 - São Paulo, SP');

-- Inserir produtos
INSERT INTO produto (codigo, nome, descricao, categoria, preco_custo, preco_venda, estoque_atual, estoque_minimo, id_fornecedor) VALUES
('SM-A54-5G-128GB', 'Samsung Galaxy A54 5G 128GB', 'Smartphone Samsung Galaxy A54 5G, 128GB de armazenamento, 8GB RAM, Tela 6.4 polegadas', 'smartphone', 1599.00, 1999.00, 15, 5, 1),
('IPHONE-15-128GB', 'Apple iPhone 15 128GB', 'iPhone 15 com chip A16 Bionic, câmera de 48MP, 128GB de armazenamento', 'smartphone', 4500.00, 5499.00, 8, 3, 2),
('MOTO-G84-5G', 'Motorola Moto G84 5G', 'Smartphone Motorola Moto G84 5G, 256GB, 12GB RAM, Câmera 50MP', 'smartphone', 1299.00, 1699.00, 12, 5, 3),
('LENOVO-IP3-I5', 'Lenovo IdeaPad 3i i5', 'Notebook Lenovo IdeaPad 3i Intel Core i5, 8GB RAM, SSD 256GB, Tela 15.6"', 'notebook', 2800.00, 3499.00, 6, 3, 5),
('MACBOOK-AIR-M2', 'MacBook Air M2 256GB', 'MacBook Air com chip M2, 8GB RAM, SSD 256GB, Tela Retina 13.6"', 'notebook', 7800.00, 9999.00, 4, 2, 2),
('GALAXY-TAB-S9', 'Samsung Galaxy Tab S9', 'Tablet Samsung Galaxy Tab S9, 128GB, 8GB RAM, Tela 11 polegadas', 'tablet', 2100.00, 2799.00, 10, 4, 1),
('IPAD-10-GER', 'Apple iPad 10ª Geração', 'iPad 10ª geração, chip A14 Bionic, 64GB, Tela Liquid Retina 10.9"', 'tablet', 2600.00, 3299.00, 7, 3, 2),
('LG-SMART-TV-55', 'LG Smart TV 55" 4K', 'Smart TV LG 55 polegadas, 4K UHD, WebOS, ThinQ AI, HDR', 'smart_tv', 2200.00, 2899.00, 5, 2, 4),
('SAMSUNG-TV-65-QLED', 'Samsung Smart TV 65" QLED', 'Smart TV Samsung QLED 65 polegadas, 4K, Processador Quantum, Tizen OS', 'smart_tv', 3800.00, 4999.00, 3, 2, 1),
('LENOVO-TAB-M10', 'Lenovo Tab M10 Plus', 'Tablet Lenovo Tab M10 Plus, 128GB, 4GB RAM, Tela 10.6"', 'tablet', 899.00, 1299.00, 18, 6, 5);

-- Inserir movimentações de entrada
INSERT INTO movimentacao (tipo_movimentacao, quantidade, motivo, observacao, id_produto, id_usuario, data_movimentacao) VALUES
('entrada', 20, 'Compra inicial de estoque', 'Primeira carga de produtos', 1, 1, '2024-11-01 09:30:00'),
('entrada', 10, 'Compra inicial de estoque', 'Primeira carga de produtos', 2, 1, '2024-11-01 10:15:00'),
('entrada', 15, 'Compra inicial de estoque', 'Primeira carga de produtos', 3, 2, '2024-11-02 08:45:00'),
('entrada', 8, 'Compra inicial de estoque', 'Primeira carga de produtos', 4, 2, '2024-11-02 14:20:00'),
('entrada', 5, 'Compra inicial de estoque', 'Produtos premium', 5, 1, '2024-11-03 11:00:00'),
('entrada', 12, 'Reposição de estoque', 'Reposição mensal', 6, 3, '2024-11-05 09:00:00'),
('entrada', 10, 'Compra inicial de estoque', 'Primeira carga de produtos', 7, 3, '2024-11-05 15:30:00'),
('entrada', 7, 'Compra inicial de estoque', 'Produtos de alta demanda', 8, 2, '2024-11-06 10:45:00'),
('entrada', 5, 'Compra inicial de estoque', 'Produtos premium', 9, 1, '2024-11-06 16:20:00'),
('entrada', 20, 'Compra inicial de estoque', 'Produtos de entrada', 10, 5, '2024-11-07 08:30:00');

-- Inserir movimentações de saída
INSERT INTO movimentacao (tipo_movimentacao, quantidade, motivo, observacao, id_produto, id_usuario, data_movimentacao) VALUES
('saida', 5, 'Venda no balcão', 'Venda para cliente final', 1, 2, '2024-11-08 10:00:00'),
('saida', 2, 'Venda online', 'Pedido e-commerce #1234', 2, 3, '2024-11-09 14:30:00'),
('saida', 3, 'Venda no balcão', 'Venda para cliente corporativo', 3, 2, '2024-11-10 11:15:00'),
('saida', 2, 'Venda online', 'Pedido e-commerce #1245', 4, 5, '2024-11-11 09:45:00'),
('saida', 1, 'Venda no balcão', 'Venda para cliente VIP', 5, 3, '2024-11-12 15:20:00'),
('saida', 2, 'Venda online', 'Pedido e-commerce #1256', 6, 2, '2024-11-13 10:30:00'),
('saida', 3, 'Venda no balcão', 'Venda para cliente final', 7, 5, '2024-11-14 13:00:00'),
('saida', 2, 'Venda corporativa', 'Venda para empresa parceira', 8, 3, '2024-11-15 16:45:00'),
('saida', 2, 'Venda online', 'Pedido e-commerce #1267', 9, 2, '2024-11-16 11:20:00'),
('saida', 2, 'Venda no balcão', 'Venda para cliente final', 10, 5, '2024-11-17 14:10:00');

-- Inserir alertas de estoque
INSERT INTO alerta_estoque (mensagem, status, id_produto, data_geracao) VALUES
('Produto MacBook Air M2 256GB está abaixo do estoque mínimo. Estoque atual: 4 unidades', 'pendente', 5, '2024-11-16 12:00:00'),
('Produto Samsung Smart TV 65" QLED está abaixo do estoque mínimo. Estoque atual: 3 unidades', 'pendente', 9, '2024-11-16 18:30:00'),
('Produto LG Smart TV 55" 4K está no limite do estoque mínimo. Estoque atual: 5 unidades', 'visualizado', 8, '2024-11-15 16:50:00');

-- ============================================
-- CONSULTAS DE VERIFICAÇÃO
-- ============================================

-- Verificar total de registros em cada tabela
SELECT 'USUARIO' AS Tabela, COUNT(*) AS Total FROM usuario
UNION ALL
SELECT 'FORNECEDOR', COUNT(*) FROM fornecedor
UNION ALL
SELECT 'PRODUTO', COUNT(*) FROM produto
UNION ALL
SELECT 'MOVIMENTACAO', COUNT(*) FROM movimentacao
UNION ALL
SELECT 'ALERTA_ESTOQUE', COUNT(*) FROM alerta_estoque;

-- Verificar produtos e seus estoques atuais
SELECT 
    p.codigo,
    p.nome,
    p.categoria,
    p.estoque_atual,
    p.estoque_minimo,
    CASE 
        WHEN p.estoque_atual <= p.estoque_minimo THEN 'CRÍTICO'
        WHEN p.estoque_atual <= (p.estoque_minimo * 1.5) THEN 'ALERTA'
        ELSE 'NORMAL'
    END AS status_estoque
FROM produto p
ORDER BY p.estoque_atual ASC;

-- ============================================
-- FIM DO SCRIPT
-- ============================================
