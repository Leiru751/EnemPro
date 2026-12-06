const bcrypt = require('bcryptjs');
const UsuarioModel = require('../models/UsuarioModel');

exports.exibirLogin = (req, res) => {
    if (req.session && req.session.usuario) {
        return res.redirect('/');
    }
    res.render('login', { erro: null, sucesso: null });
};

exports.cadastrar = async (req, res) => {
    try {
        const { nome, email, senha } = req.body;
        if (!nome || !email || !senha) {
            return res.status(400).render('login', { erro: 'Preencha todos os campos.', sucesso: null });
        }

        const existente = await UsuarioModel.buscarPorEmail(email);
        if (existente) {
            return res.status(400).render('login', { erro: 'E-mail já cadastrado.', sucesso: null });
        }

        const senhaHash = await bcrypt.hash(senha, 10);
        await UsuarioModel.criar({ nome, email, senhaHash });

        return res.render('login', { erro: null, sucesso: 'Cadastro realizado! Faça login para entrar.' });
    } catch (error) {
        console.error(error);
        return res.status(500).send('Erro ao cadastrar usuário.');
    }
};

exports.login = async (req, res) => {
    try {
        const { email, senha } = req.body;
        const usuario = await UsuarioModel.buscarPorEmail(email);

        if (!usuario || !(await bcrypt.compare(senha, usuario.senha))) {
            return res.status(401).render('login', { erro: 'E-mail ou senha inválidos.', sucesso: null });
        }

        req.session.usuario = { id: usuario.id, nome: usuario.nome, email: usuario.email };
        return res.redirect('/');
    } catch (error) {
        console.error(error);
        return res.status(500).send('Erro ao fazer login.');
    }
};

exports.logout = (req, res) => {
    req.session.destroy(() => res.redirect('/login'));
};