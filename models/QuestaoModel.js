const { run, get, all } = require('../database/db');

class QuestaoModel {
    static async listarSimulados() {
        return await all(`SELECT * FROM simulados ORDER BY id ASC`);
    }

    static async criarSimulado({ titulo, tipo, area, ano, caderno }) {
        return await run(
            `INSERT INTO simulados (titulo, tipo, area, ano, caderno) VALUES (?, ?, ?, ?, ?)`,
            [titulo, tipo, area, ano, caderno]
        );
    }

    static async listarPorSimulado(simuladoId) {
        return await all(
            `SELECT * FROM questoes WHERE simulado_id = ? ORDER BY numero ASC, id ASC`,
            [simuladoId]
        );
    }

    static async buscarPorId(id) {
        return await get(`SELECT * FROM questoes WHERE id = ?`, [id]);
    }

    static async criar(d) {
        return await run(
            `INSERT INTO questoes (simulado_id, numero, texto_apoio, imagem_url, comando, alternativa_a, alternativa_b, alternativa_c, alternativa_d, alternativa_e, gabarito, usuario_id)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [d.simulado_id, d.numero, d.texto_apoio, d.imagem_url || null, d.comando, d.alternativa_a, d.alternativa_b, d.alternativa_c, d.alternativa_d, d.alternativa_e, d.gabarito, d.usuario_id]
        );
    }

    static async atualizar(id, d) {
        return await run(
            `UPDATE questoes SET simulado_id = ?, numero = ?, texto_apoio = ?, imagem_url = ?, comando = ?, alternativa_a = ?, alternativa_b = ?, alternativa_c = ?, alternativa_d = ?, alternativa_e = ?, gabarito = ? WHERE id = ?`,
            [d.simulado_id, d.numero, d.texto_apoio, d.imagem_url || null, d.comando, d.alternativa_a, d.alternativa_b, d.alternativa_c, d.alternativa_d, d.alternativa_e, d.gabarito, id]
        );
    }

    static async deletar(id) {
        return await run(`DELETE FROM questoes WHERE id = ?`, [id]);
    }
}

module.exports = QuestaoModel;