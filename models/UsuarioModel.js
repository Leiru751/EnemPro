const { run, get } = require('../database/db');

class UsuarioModel {
    static async criar({ nome, email, senhaHash }) {
        return await run(
            `INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)`,
            [nome, email, senhaHash]
        );
    }

    static async buscarPorEmail(email) {
        return await get(`SELECT * FROM usuarios WHERE email = ?`, [email]);
    }
}

module.exports = UsuarioModel;