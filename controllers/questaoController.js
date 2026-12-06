const QuestaoModel = require('../models/QuestaoModel');

exports.listar = async (req, res) => {
    const simulados = await QuestaoModel.listarSimulados();
    const simuladoAtualId = Number(req.query.simulado) || (simulados[0] ? simulados[0].id : 1);
    const simuladoAtual = simulados.find(s => s.id === simuladoAtualId) || simulados[0];
    const questoes = simuladoAtual ? await QuestaoModel.listarPorSimulado(simuladoAtual.id) : [];

    res.render('simulados', {
        simulados,
        simuladoAtual,
        questoes,
        questaoEditando: null
    });
};

exports.criarSimulado = async (req, res) => {
    const result = await QuestaoModel.criarSimulado(req.body);
    res.redirect(`/simulados?simulado=${result.id}`);
};

exports.criar = async (req, res) => {
    await QuestaoModel.criar({ ...req.body, usuario_id: req.session.usuario.id });
    res.redirect(`/simulados?simulado=${req.body.simulado_id}`);
};

exports.exibirFormularioEdicao = async (req, res) => {
    const questaoEditando = await QuestaoModel.buscarPorId(req.params.id);
    if (!questaoEditando) return res.redirect('/simulados');

    const simulados = await QuestaoModel.listarSimulados();
    const simuladoAtual = simulados.find(s => s.id === questaoEditando.simulado_id) || simulados[0];
    const questoes = await QuestaoModel.listarPorSimulado(simuladoAtual.id);

    res.render('simulados', {
        simulados,
        simuladoAtual,
        questoes,
        questaoEditando
    });
};

exports.atualizar = async (req, res) => {
    await QuestaoModel.atualizar(req.params.id, req.body);
    res.redirect(`/simulados?simulado=${req.body.simulado_id}`);
};

exports.deletar = async (req, res) => {
    const questao = await QuestaoModel.buscarPorId(req.params.id);
    const simId = questao ? questao.simulado_id : 1;
    await QuestaoModel.deletar(req.params.id);
    res.redirect(`/simulados?simulado=${simId}`);
};