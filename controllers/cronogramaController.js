const CronogramaModel = require('../models/CronogramaModel');

exports.listar = async (req, res) => {
    const usuarioId = req.session.usuario.id;
    await CronogramaModel.garantirCronogramaInicial(usuarioId);

    const ano = 2026;
    let mes = Number(req.query.mes) || 1;
    if (mes < 1 || mes > 11) mes = 1; // De Janeiro (1) até Novembro (11)

    const itens = await CronogramaModel.listarPorMes(usuarioId, ano, mes);
    const itemEditando = req.query.editar ? await CronogramaModel.buscarPorId(req.query.editar, usuarioId) : null;

    res.render('cronograma', { ano, mes, itens, itemEditando });
};

exports.criar = async (req, res) => {
    const { data, materia, assunto } = req.body;
    await CronogramaModel.criar({ usuario_id: req.session.usuario.id, data, materia, assunto });
    const mes = Number(data.split('-')[1]) || 1;
    res.redirect(`/cronograma?mes=${mes}`);
};

exports.atualizar = async (req, res) => {
    const { data, materia, assunto } = req.body;
    await CronogramaModel.atualizar(req.params.id, req.session.usuario.id, { data, materia, assunto });
    const mes = Number(data.split('-')[1]) || 1;
    res.redirect(`/cronograma?mes=${mes}`);
};

exports.deletar = async (req, res) => {
    const item = await CronogramaModel.buscarPorId(req.params.id, req.session.usuario.id);
    const mes = item ? Number(item.data.split('-')[1]) : 1;
    await CronogramaModel.deletar(req.params.id, req.session.usuario.id);
    res.redirect(`/cronograma?mes=${mes}`);
};