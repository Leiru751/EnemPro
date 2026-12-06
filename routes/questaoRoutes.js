const express = require('express');
const router = express.Router();
const questaoController = require('../controllers/questaoController');
const { estaAutenticado } = require('../middlewares/authMiddleware');

router.get('/simulados', questaoController.listar);
router.post('/simulados/novo-caderno', estaAutenticado, questaoController.criarSimulado);
router.post('/simulados', estaAutenticado, questaoController.criar);
router.get('/simulados/editar/:id', estaAutenticado, questaoController.exibirFormularioEdicao);
router.put('/simulados/:id', estaAutenticado, questaoController.atualizar);
router.delete('/simulados/:id', estaAutenticado, questaoController.deletar);

module.exports = router;