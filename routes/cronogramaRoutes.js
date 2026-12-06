const express = require('express');
const router = express.Router();
const cronogramaController = require('../controllers/cronogramaController');
const { estaAutenticado } = require('../middlewares/authMiddleware');

router.get('/cronograma', estaAutenticado, cronogramaController.listar);
router.post('/cronograma', estaAutenticado, cronogramaController.criar);
router.put('/cronograma/:id', estaAutenticado, cronogramaController.atualizar);
router.delete('/cronograma/:id', estaAutenticado, cronogramaController.deletar);

module.exports = router;