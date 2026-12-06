const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');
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
                await popularSimuladoLinguagens({ run, get });
                await popularSimuladoHumanas({ run, get });
                await popularSimuladoNatureza({ run, get });
                await popularSimuladoMatematica({ run, get });
            }
        });
    }
});

module.exports = { db, run, get, all };