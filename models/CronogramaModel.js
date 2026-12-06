const { run, get, all } = require('../database/db');

// Mapeamento por dia da semana (1=Seg, 2=Ter, 3=Qua, 4=Qui, 5=Sex, 6=Sáb, 0=Dom)
const CRONOGRAMA_PADRAO = {
    1: [ // Janeiro
        {
            1: ['Matemática', 'Matemática Básica'],
            2: ['Biologia', 'Ecologia'],
            3: ['História', 'Brasil Colônia'],
            4: ['Química', 'Química Geral'],
            5: ['Linguagens', 'Gêneros Textuais e Tipologias'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Razão e Proporção'],
            2: ['Física', 'Energia'],
            3: ['Geografia', 'Espaço Agrário e Dinâmicas do Campo'],
            4: ['Química', 'Atomística'],
            5: ['Filosofia e Sociologia', 'Filosofia Antiga'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Matemática Financeira'],
            2: ['Biologia', 'Zoologia e Parasitologia'],
            3: ['História', 'Brasil Império (1822–1889)'],
            4: ['Química', 'Ligações e Forças Intermoleculares'],
            5: ['Linguagens', 'Funções da Linguagem e Variações Linguísticas'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Estatística: Média, Moda e Mediana'],
            2: ['Física', 'Dinâmica'],
            3: ['Geografia', 'Espaço Urbano e Dinâmicas das Cidades'],
            4: ['Química', 'Estequiometria'],
            5: ['Filosofia e Sociologia', 'Sociologia Clássica'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        }
    ],
    2: [ // Fevereiro
        {
            1: ['Matemática', 'Funções'],
            2: ['Biologia', 'Fisiologia Humana e Homeostase'],
            3: ['Geografia', 'Geopolítica e Dinâmicas Globais'],
            4: ['Química', 'Química Orgânica'],
            5: ['Linguagens', 'Interpretação Textual'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Geometria Plana'],
            2: ['Física', 'Termologia'],
            3: ['História', 'Brasil Colônia'],
            4: ['Química', 'Química Geral'],
            5: ['Filosofia e Sociologia', 'Filosofia Moderna'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Geometria Espacial'],
            2: ['Física', 'Eletrodinâmica'],
            3: ['História', 'Brasil Império (1822–1889)'],
            4: ['Química', 'Atomística'],
            5: ['Filosofia e Sociologia', 'Eixos Sociológicos'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Matemática Básica'],
            2: ['Física', 'Ondulatória'],
            3: ['Geografia', 'Espaço Agrário e Dinâmicas do Campo'],
            4: ['Química', 'Ligações e Forças Intermoleculares'],
            5: ['Filosofia e Sociologia', 'Filosofia Contemporânea'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        }
    ],
    3: [ // Março
        {
            1: ['Matemática', 'Razão e Proporção'],
            2: ['Biologia', 'Ecologia'],
            3: ['Geografia', 'Espaço Urbano e Dinâmicas das Cidades'],
            4: ['Química', 'Estequiometria'],
            5: ['Linguagens', 'Gêneros Textuais e Tipologias'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Matemática Financeira'],
            2: ['Física', 'Energia'],
            3: ['Geografia', 'Geopolítica e Dinâmicas Globais'],
            4: ['Química', 'Química Orgânica'],
            5: ['Filosofia e Sociologia', 'Filosofia Antiga'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Estatística: Média, Moda e Mediana'],
            2: ['Biologia', 'Zoologia e Parasitologia'],
            3: ['História', 'Brasil Colônia'],
            4: ['Química', 'Química Geral'],
            5: ['Linguagens', 'Funções da Linguagem e Variações Linguísticas'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Funções'],
            2: ['Física', 'Dinâmica'],
            3: ['História', 'Brasil Império (1822–1889)'],
            4: ['Química', 'Atomística'],
            5: ['Filosofia e Sociologia', 'Sociologia Clássica'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        }
    ],
    4: [ // Abril
        {
            1: ['Matemática', 'Geometria Plana'],
            2: ['Biologia', 'Fisiologia Humana e Homeostase'],
            3: ['Geografia', 'Espaço Agrário e Dinâmicas do Campo'],
            4: ['Química', 'Ligações e Forças Intermoleculares'],
            5: ['Linguagens', 'Interpretação Textual'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Geometria Espacial'],
            2: ['Física', 'Termologia'],
            3: ['Geografia', 'Espaço Urbano e Dinâmicas das Cidades'],
            4: ['Química', 'Estequiometria'],
            5: ['Filosofia e Sociologia', 'Filosofia Moderna'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Matemática Básica'],
            2: ['Física', 'Eletrodinâmica'],
            3: ['Geografia', 'Geopolítica e Dinâmicas Globais'],
            4: ['Química', 'Química Orgânica'],
            5: ['Filosofia e Sociologia', 'Eixos Sociológicos'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Razão e Proporção'],
            2: ['Física', 'Ondulatória'],
            3: ['História', 'Brasil Colônia'],
            4: ['Química', 'Química Geral'],
            5: ['Filosofia e Sociologia', 'Filosofia Contemporânea'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        }
    ],
    5: [ // Maio
        {
            1: ['Matemática', 'Matemática Financeira'],
            2: ['Biologia', 'Ecologia'],
            3: ['História', 'Brasil Império (1822–1889)'],
            4: ['Química', 'Atomística'],
            5: ['Linguagens', 'Gêneros Textuais e Tipologias'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Estatística: Média, Moda e Mediana'],
            2: ['Física', 'Energia'],
            3: ['Geografia', 'Espaço Agrário e Dinâmicas do Campo'],
            4: ['Química', 'Ligações e Forças Intermoleculares'],
            5: ['Filosofia e Sociologia', 'Filosofia Antiga'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Funções'],
            2: ['Biologia', 'Zoologia e Parasitologia'],
            3: ['Geografia', 'Espaço Urbano e Dinâmicas das Cidades'],
            4: ['Química', 'Estequiometria'],
            5: ['Linguagens', 'Funções da Linguagem e Variações Linguísticas'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Geometria Plana'],
            2: ['Física', 'Dinâmica'],
            3: ['Geografia', 'Geopolítica e Dinâmicas Globais'],
            4: ['Química', 'Química Orgânica'],
            5: ['Filosofia e Sociologia', 'Sociologia Clássica'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        }
    ],
    6: [ // Junho
        {
            1: ['Matemática', 'Geometria Espacial'],
            2: ['Biologia', 'Fisiologia Humana e Homeostase'],
            3: ['História', 'Brasil Colônia'],
            4: ['Química', 'Química Geral'],
            5: ['Linguagens', 'Interpretação Textual'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Matemática Básica'],
            2: ['Física', 'Termologia'],
            3: ['História', 'Brasil Império (1822–1889)'],
            4: ['Química', 'Atomística'],
            5: ['Filosofia e Sociologia', 'Filosofia Moderna'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Razão e Proporção'],
            2: ['Física', 'Eletrodinâmica'],
            3: ['Geografia', 'Espaço Agrário e Dinâmicas do Campo'],
            4: ['Química', 'Ligações e Forças Intermoleculares'],
            5: ['Filosofia e Sociologia', 'Eixos Sociológicos'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Matemática Financeira'],
            2: ['Física', 'Ondulatória'],
            3: ['Geografia', 'Espaço Urbano e Dinâmicas das Cidades'],
            4: ['Química', 'Estequiometria'],
            5: ['Filosofia e Sociologia', 'Filosofia Contemporânea'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        }
    ],
    7: [ // Julho
        {
            1: ['Matemática', 'Estatística: Média, Moda e Mediana'],
            2: ['Biologia', 'Ecologia'],
            3: ['Geografia', 'Geopolítica e Dinâmicas Globais'],
            4: ['Química', 'Química Orgânica'],
            5: ['Linguagens', 'Gêneros Textuais e Tipologias'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Funções'],
            2: ['Física', 'Energia'],
            3: ['História', 'Brasil Colônia'],
            4: ['Química', 'Química Geral'],
            5: ['Filosofia e Sociologia', 'Filosofia Antiga'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Geometria Plana'],
            2: ['Biologia', 'Zoologia e Parasitologia'],
            3: ['História', 'Brasil Império (1822–1889)'],
            4: ['Química', 'Atomística'],
            5: ['Linguagens', 'Funções da Linguagem e Variações Linguísticas'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Geometria Espacial'],
            2: ['Física', 'Dinâmica'],
            3: ['Geografia', 'Espaço Agrário e Dinâmicas do Campo'],
            4: ['Química', 'Ligações e Forças Intermoleculares'],
            5: ['Filosofia e Sociologia', 'Sociologia Clássica'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        }
    ],
    8: [ // Agosto
        {
            1: ['Matemática', 'Matemática Básica'],
            2: ['Biologia', 'Fisiologia Humana e Homeostase'],
            3: ['Geografia', 'Espaço Urbano e Dinâmicas das Cidades'],
            4: ['Química', 'Estequiometria'],
            5: ['Linguagens', 'Interpretação Textual'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Razão e Proporção'],
            2: ['Física', 'Termologia'],
            3: ['Geografia', 'Geopolítica e Dinâmicas Globais'],
            4: ['Química', 'Química Orgânica'],
            5: ['Filosofia e Sociologia', 'Filosofia Moderna'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Matemática Financeira'],
            2: ['Física', 'Eletrodinâmica'],
            3: ['História', 'Brasil Colônia'],
            4: ['Química', 'Química Geral'],
            5: ['Filosofia e Sociologia', 'Eixos Sociológicos'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Estatística: Média, Moda e Mediana'],
            2: ['Física', 'Ondulatória'],
            3: ['História', 'Brasil Império (1822–1889)'],
            4: ['Química', 'Atomística'],
            5: ['Filosofia e Sociologia', 'Filosofia Contemporânea'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        }
    ],
    9: [ // Setembro
        {
            1: ['Matemática', 'Funções'],
            2: ['Biologia', 'Ecologia'],
            3: ['Geografia', 'Espaço Agrário e Dinâmicas do Campo'],
            4: ['Química', 'Ligações e Forças Intermoleculares'],
            5: ['Linguagens', 'Gêneros Textuais e Tipologias'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Geometria Plana'],
            2: ['Física', 'Energia'],
            3: ['Geografia', 'Espaço Urbano e Dinâmicas das Cidades'],
            4: ['Química', 'Estequiometria'],
            5: ['Filosofia e Sociologia', 'Filosofia Antiga'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Geometria Espacial'],
            2: ['Biologia', 'Zoologia e Parasitologia'],
            3: ['Geografia', 'Geopolítica e Dinâmicas Globais'],
            4: ['Química', 'Química Orgânica'],
            5: ['Linguagens', 'Funções da Linguagem e Variações Linguísticas'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Matemática Básica'],
            2: ['Física', 'Dinâmica'],
            3: ['História', 'Brasil Colônia'],
            4: ['Química', 'Química Geral'],
            5: ['Filosofia e Sociologia', 'Sociologia Clássica'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        }
    ],
    10: [ // Outubro
        {
            1: ['Matemática', 'Razão e Proporção'],
            2: ['Biologia', 'Fisiologia Humana e Homeostase'],
            3: ['História', 'Brasil Império (1822–1889)'],
            4: ['Química', 'Atomística'],
            5: ['Linguagens', 'Interpretação Textual'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Matemática Financeira'],
            2: ['Física', 'Termologia'],
            3: ['Geografia', 'Espaço Agrário e Dinâmicas do Campo'],
            4: ['Química', 'Ligações e Forças Intermoleculares'],
            5: ['Filosofia e Sociologia', 'Filosofia Moderna'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Estatística: Média, Moda e Mediana'],
            2: ['Física', 'Eletrodinâmica'],
            3: ['Geografia', 'Espaço Urbano e Dinâmicas das Cidades'],
            4: ['Química', 'Estequiometria'],
            5: ['Filosofia e Sociologia', 'Eixos Sociológicos'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Funções'],
            2: ['Física', 'Ondulatória'],
            3: ['Geografia', 'Geopolítica e Dinâmicas Globais'],
            4: ['Química', 'Química Orgânica'],
            5: ['Filosofia e Sociologia', 'Filosofia Contemporânea'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        }
    ],
    11: [ // Novembro (Semanas 1 e 2)
        {
            1: ['Matemática', 'Geometria Plana'],
            2: ['Biologia', 'Ecologia'],
            3: ['História', 'Brasil Colônia'],
            4: ['Química', 'Estequiometria'],
            5: ['Linguagens', 'Interpretação Textual'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        },
        {
            1: ['Matemática', 'Geometria Espacial'],
            2: ['Física', 'Eletrodinâmica'],
            3: ['História', 'Brasil Império (1822–1889)'],
            4: ['Química', 'Química Orgânica'],
            5: ['Linguagens', 'Funções da Linguagem e Variações Linguísticas'],
            6: ['Simulado', 'Simulado'],
            0: ['Redação', 'Redação']
        }
    ]
};

class CronogramaModel {
    static async popularCronogramaPadrao(usuarioId) {
        const ano = 2026;
        const inicio = new Date(ano, 0, 1);  // 01 de Janeiro
        const fim = new Date(ano, 10, 14);   // 14 de Novembro

        await run('BEGIN TRANSACTION');
        try {
            for (let d = new Date(inicio); d <= fim; d.setDate(d.getDate() + 1)) {
                const mes = d.getMonth() + 1;
                const dia = d.getDate();
                const semanaIdx = Math.floor((dia - 1) / 7); // 0=Sem 1, 1=Sem 2, 2=Sem 3, 3=Sem 4
                const diaSemana = d.getDay();

                const planoSemana = CRONOGRAMA_PADRAO[mes]?.[semanaIdx];
                if (!planoSemana || !planoSemana[diaSemana]) continue;

                const [materia, assunto] = planoSemana[diaSemana];
                const dataStr = `${ano}-${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;

                await run(
                    `INSERT INTO cronograma (usuario_id, data, materia, assunto) VALUES (?, ?, ?, ?)`,
                    [usuarioId, dataStr, materia, assunto]
                );
            }
            await run('COMMIT');
        } catch (err) {
            await run('ROLLBACK');
            throw err;
        }
    }

    static async garantirCronogramaInicial(usuarioId) {
        const existente = await get(`SELECT COUNT(*) as total FROM cronograma WHERE usuario_id = ?`, [usuarioId]);
        if (existente && existente.total > 0) return;
        await this.popularCronogramaPadrao(usuarioId);
    }

    static async restaurarPadrao(usuarioId) {
        await run(`DELETE FROM cronograma WHERE usuario_id = ?`, [usuarioId]);
        await this.popularCronogramaPadrao(usuarioId);
    }

    static async listarPorMes(usuarioId, ano, mes) {
        const mesStr = String(mes).padStart(2, '0');
        const prefixo = `${ano}-${mesStr}-%`;
        return await all(
            `SELECT * FROM cronograma WHERE usuario_id = ? AND data LIKE ? ORDER BY data ASC, id ASC`,
            [usuarioId, prefixo]
        );
    }

    static async buscarPorId(id, usuarioId) {
        return await get(`SELECT * FROM cronograma WHERE id = ? AND usuario_id = ?`, [id, usuarioId]);
    }

    static async criar({ usuario_id, data, materia, assunto }) {
        return await run(
            `INSERT INTO cronograma (usuario_id, data, materia, assunto) VALUES (?, ?, ?, ?)`,
            [usuario_id, data, materia, assunto]
        );
    }

    static async atualizar(id, usuarioId, { data, materia, assunto }) {
        return await run(
            `UPDATE cronograma SET data = ?, materia = ?, assunto = ? WHERE id = ? AND usuario_id = ?`,
            [data, materia, assunto, id, usuarioId]
        );
    }

    static async deletar(id, usuarioId) {
        return await run(`DELETE FROM cronograma WHERE id = ? AND usuario_id = ?`, [id, usuarioId]);
    }
}

module.exports = CronogramaModel;