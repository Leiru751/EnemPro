const QuestaoModel = require('../models/QuestaoModel');

exports.listar = async (req, res) => {
    try {
        const simulados = await QuestaoModel.listarSimulados();
        const simuladoAtualId = Number(req.query.simulado) || (simulados[0] ? simulados[0].id : null);
        const simuladoAtual = simulados.find(s => Number(s.id) === simuladoAtualId) || simulados[0] || null;
        const questoesBrutas = simuladoAtual ? await QuestaoModel.listarPorSimulado(simuladoAtual.id) : [];
        const questoes = [...questoesBrutas].sort((a, b) => Number(a.numero) - Number(b.numero));

        res.render('simulados', {
            simulados,
            simuladoAtual,
            questoes,
            questaoEditando: null
        });
    } catch (err) {
        console.error('Erro ao listar simulados:', err.message);
        res.status(500).send('Erro ao carregar os simulados.');
    }
};

exports.criarSimulado = async (req, res) => {
    try {
        const result = await QuestaoModel.criarSimulado(req.body);
        res.redirect(result && result.id ? `/simulados?simulado=${result.id}` : '/simulados');
    } catch (err) {
        console.error('Erro ao criar simulado:', err.message);
        res.status(500).send('Erro ao criar o simulado.');
    }
};

exports.criar = async (req, res) => {
    try {
        const usuarioId = req.session && req.session.usuario ? req.session.usuario.id : null;
        await QuestaoModel.criar({ ...req.body, usuario_id: usuarioId });
        res.redirect(req.body.simulado_id ? `/simulados?simulado=${req.body.simulado_id}` : '/simulados');
    } catch (err) {
        console.error('Erro ao criar questão:', err.message);
        res.status(500).send('Erro ao cadastrar a questão.');
    }
};

exports.exibirFormularioEdicao = async (req, res) => {
    try {
        const questaoEditando = await QuestaoModel.buscarPorId(req.params.id);
        if (!questaoEditando) return res.redirect('/simulados');

        const simulados = await QuestaoModel.listarSimulados();
        const simuladoAtual = simulados.find(s => Number(s.id) === Number(questaoEditando.simulado_id)) || simulados[0] || null;
        const questoesBrutas = simuladoAtual ? await QuestaoModel.listarPorSimulado(simuladoAtual.id) : [];
        const questoes = [...questoesBrutas].sort((a, b) => Number(a.numero) - Number(b.numero));

        res.render('simulados', {
            simulados,
            simuladoAtual,
            questoes,
            questaoEditando
        });
    } catch (err) {
        console.error('Erro ao abrir edição da questão:', err.message);
        res.status(500).send('Erro ao carregar a questão para edição.');
    }
};

exports.atualizar = async (req, res) => {
    try {
        await QuestaoModel.atualizar(req.params.id, req.body);
        res.redirect(req.body.simulado_id ? `/simulados?simulado=${req.body.simulado_id}` : '/simulados');
    } catch (err) {
        console.error('Erro ao atualizar questão:', err.message);
        res.status(500).send('Erro ao atualizar a questão.');
    }
};

exports.deletar = async (req, res) => {
    try {
        const questao = await QuestaoModel.buscarPorId(req.params.id);
        const redirectUrl = questao && questao.simulado_id
            ? `/simulados?simulado=${questao.simulado_id}`
            : '/simulados';
        await QuestaoModel.deletar(req.params.id);
        res.redirect(redirectUrl);
    } catch (err) {
        console.error('Erro ao deletar questão:', err.message);
        res.status(500).send('Erro ao excluir a questão.');
    }
};