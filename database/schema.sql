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
    tipo TEXT NOT NULL, -- 'Completo (Dia 1 - 90 questões)', 'Completo (Dia 2 - 90 questões)' ou 'Por Área (45 questões)'
    area TEXT NOT NULL,
    ano INTEGER NOT NULL,
    caderno TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS questoes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    simulado_id INTEGER NOT NULL,
    numero INTEGER NOT NULL,
    texto_apoio TEXT NOT NULL,
    imagem_url TEXT,
    comando TEXT NOT NULL,
    alternativa_a TEXT NOT NULL,
    alternativa_b TEXT NOT NULL,
    alternativa_c TEXT NOT NULL,
    alternativa_d TEXT NOT NULL,
    alternativa_e TEXT NOT NULL,
    gabarito TEXT NOT NULL,
    usuario_id INTEGER,
    FOREIGN KEY (simulado_id) REFERENCES simulados(id) ON DELETE CASCADE,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS cronograma (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    usuario_id INTEGER NOT NULL,
    data TEXT NOT NULL, -- Formato YYYY-MM-DD (ex: 2026-01-05)
    materia TEXT NOT NULL,
    assunto TEXT NOT NULL,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

-- Simulados iniciais do ENEM (Completos divididos em 2 dias + Por Área)
INSERT OR IGNORE INTO simulados (id, titulo, tipo, area, ano, caderno) VALUES
(1, 'ENEM 2022 - Caderno Azul - Dia 1', 'Completo (Dia 1 - 90 questões)', 'Linguagens e Ciências Humanas', 2022, 'Azul'),
(2, 'ENEM 2022 - Caderno Azul - Dia 2', 'Completo (Dia 2 - 90 questões)', 'Ciências da Natureza e Matemática', 2022, 'Azul'),
(3, 'Simulado por Área - Linguagens (45 questões)', 'Por Área (45 questões)', 'Linguagens, Códigos e suas Tecnologias', 2023, 'Azul'),
(4, 'Simulado por Área - Ciências Humanas (45 questões)', 'Por Área (45 questões)', 'Ciências Humanas e suas Tecnologias', 2023, 'Azul'),
(5, 'Simulado por Área - Ciências da Natureza (45 questões)', 'Por Área (45 questões)', 'Ciências da Natureza e suas Tecnologias', 2023, 'Azul'),
(6, 'Simulado por Área - Matemática (45 questões)', 'Por Área (45 questões)', 'Matemática e suas Tecnologias', 2023, 'Azul');

-- Questões de exemplo no padrão oficial do ENEM
INSERT OR IGNORE INTO questoes (id, simulado_id, numero, texto_apoio, imagem_url, comando, alternativa_a, alternativa_b, alternativa_c, alternativa_d, alternativa_e, gabarito) VALUES
(
    1,
    1,
    1,
    '“A língua não é um sistema fechado e imutável; ela se transforma conforme as necessidades comunicativas de seus falantes em diferentes contextos sociais, regionais e históricos.”',
    NULL,
    'Considerando a concepção sociolinguística apresentada no texto de apoio, a variação linguística deve ser compreendida como um fenômeno',
    'restrito às camadas sociais sem acesso à escolarização formal.',
    'prejudicial à preservação da unidade nacional do idioma.',
    'natural e inerente à dinâmica histórica e cultural das línguas.',
    'exclusivo da modalidade oral em situações informais.',
    'decorrente do desconhecimento das regras da gramática normativa.',
    'C'
),
(
    2,
    2,
    91,
    'Em uma usina hidrelétrica, a água armazenada em um reservatório elevado desce por dutos até acionar as turbinas acopladas aos geradores elétricos.',
    NULL,
    'Durante a queda da água pelo duto até a turbina, ocorre principalmente a transformação de energia',
    'cinética em energia térmica.',
    'potencial gravitacional em energia cinética.',
    'elétrica em energia potencial elástica.',
    'química em energia mecânica.',
    'nuclear em energia luminosa.',
    'B'
);