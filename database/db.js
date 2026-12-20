const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');
const { popularSimulado2024Dia1 } = require('./seed2024Dia1');
const { popularSimulado2024Dia2 } = require('./seed2024Dia2');
const { popularSimulado2025Dia1 } = require('./seed2025Dia1');
const { popularSimulado2025Dia2 } = require('./seed2025Dia2');
const { popularSimulado2026Dia1 } = require('./seed2026Dia1');
const { popularSimulado2026Dia2 } = require('./seed2026Dia2');
const { popularSimuladoLinguagens } = require('./seedLinguagens');
const { popularSimuladoHumanas } = require('./seedHumanas');
const { popularSimuladoNatureza } = require('./seedNatureza');
const { popularSimuladoMatematica } = require('./seedMatematica');

const dbPath = path.resolve(__dirname, 'enempro.sqlite');
const schemaPath = path.resolve(__dirname, 'schema.sql');

const run = (sql, params = []) => new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
        if (err) reject(err);
        else resolve({ id: this.lastID, changes: this.changes });
    });
});

const get = (sql, params = []) => new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
        if (err) reject(err);
        else resolve(row);
    });
});

const all = (sql, params = []) => new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
    });
});

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Erro ao conectar ao SQLite3:', err.message);
    } else {
        const schema = fs.readFileSync(schemaPath, 'utf8');
        db.exec(schema, async (execErr) => {
            if (execErr) {
                console.error('Erro ao executar schema.sql:', execErr.message);
            } else {
                console.log('Banco SQLite3 e tabelas prontos.');
                try {
                    await run(`PRAGMA foreign_keys = ON`);
                    await run(`DELETE FROM questoes WHERE simulado_id IN (SELECT id FROM simulados WHERE ano = 2022 OR titulo LIKE '%2022%')`);
                    const removidos = await run(`DELETE FROM simulados WHERE ano = 2022 OR titulo LIKE '%2022%'`);
                    if (removidos.changes > 0) {
                        console.log(`${removidos.changes} simulado(s) de 2022 removido(s).`);
                    }

                    await popularSimuladoLinguagens({ run, get });
                    await popularSimuladoHumanas({ run, get });
                    await popularSimuladoNatureza({ run, get });
                    await popularSimuladoMatematica({ run, get });
                    await popularSimulado2026Dia1({ run, get });
                    await popularSimulado2026Dia2({ run, get });
                    await popularSimulado2025Dia1({ run, get });
                    await popularSimulado2025Dia2({ run, get });
                    await popularSimulado2024Dia1({ run, get });
                    await popularSimulado2024Dia2({ run, get });
                } catch (seedErr) {
                    console.error('Erro ao popular simulados:', seedErr.message);
                }
            }
        });
    }
});

module.exports = { db, run, get, all };