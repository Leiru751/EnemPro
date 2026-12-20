PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    senha TEXT NOT NULL,
    criado_em DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS simulados (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL,
    tipo TEXT NOT NULL, -- 'Completo (Dia 1 - 85 questões)', 'Completo (Dia 2 - 90 questões)' ou 'Por Área (45 questões)'
    area TEXT NOT NULL,
    ano INTEGER NOT NULL,
    caderno TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS questoes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    simulado_id INTEGER NOT NULL,
    numero INTEGER NOT NULL,
    texto_apoio TEXT,
    imagem_url TEXT,
    comando TEXT NOT NULL,
    alternativa_a TEXT NOT NULL,
    alternativa_b TEXT NOT NULL,
    alternativa_c TEXT NOT NULL,
    alternativa_d TEXT NOT NULL,
    alternativa_e TEXT NOT NULL,
    gabarito CHAR(1) NOT NULL,
    FOREIGN KEY (simulado_id) REFERENCES simulados(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS cronograma (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    usuario_id INTEGER NOT NULL,
    data TEXT NOT NULL, -- Formato YYYY-MM-DD (ex: 2026-01-05)
    materia TEXT NOT NULL,
    assunto TEXT NOT NULL,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

-- Simulados oficiais do ENEM (Dias 1 sem Língua Estrangeira: Q06 a Q90; Dias 2: Q91 a Q180)
INSERT OR IGNORE INTO simulados (id, titulo, tipo, area, ano, caderno) VALUES
(5, 'Simulado por Área - Ciências da Natureza (45 questões)', 'Por Área (45 questões)', 'Ciências da Natureza e suas Tecnologias', 2023, 'Azul'),
(6, 'Simulado por Área - Matemática (45 questões)', 'Por Área (45 questões)', 'Matemática e suas Tecnologias', 2023, 'Azul'),
(7, 'ENEM 2026 - Dia 1', 'Completo (Dia 1 - 85 questões)', 'Linguagens e Ciências Humanas (Q06 a Q90 - sem Língua Estrangeira)', 2026, 'Azul'),
(8, 'ENEM 2026 - Dia 2', 'Completo (Dia 2 - 90 questões)', 'Ciências da Natureza e Matemática (Q91 a Q180)', 2026, 'Azul'),
(9, 'ENEM 2025 - Dia 1', 'Completo (Dia 1 - 85 questões)', 'Linguagens e Ciências Humanas (Q06 a Q90 - sem Língua Estrangeira)', 2025, 'Azul'),
(10, 'ENEM 2025 - Dia 2', 'Completo (Dia 2 - 90 questões)', 'Ciências da Natureza e Matemática (Q91 a Q180)', 2025, 'Azul'),
(11, 'ENEM 2024 - Dia 1', 'Completo (Dia 1 - 85 questões)', 'Linguagens e Ciências Humanas (Q06 a Q90 - sem Língua Estrangeira)', 2024, 'Azul'),
(12, 'ENEM 2024 - Dia 2', 'Completo (Dia 2 - 90 questões)', 'Ciências da Natureza e Matemática (Q91 a Q180)', 2024, 'Azul');