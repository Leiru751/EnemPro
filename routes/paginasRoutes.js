const express = require('express');
const router = express.Router();

// Páginas iniciais
router.get('/', (req, res) => res.render('home'));
router.get('/home', (req, res) => res.render('home'));
router.get('/index', (req, res) => res.render('index'));

// Lista exata das suas páginas de matérias e assuntos na pasta views/
const paginasConteudo = [
    'atomistica',
    'biologia',
    'brasil_imperio',
    'brasil-colonia',
    'ecologia',
    'energia-mecanica',
    'espaco_agrario',
    'espaco_urbano',
    'estatistica',
    'estequiometria',
    'filosofia',
    'filosofia_antiga',
    'filosofia_contemporanea',
    'filosofia_moderna',
    'fisica',
    'fisiologia',
    'generos-textuais',
    'geografia',
    'geopolitica',
    'historia',
    'ligacoes',
    'linguagens',
    'linguagens_funcoes_variacoes',
    'linguagens_interpretacao',
    'matematica',
    'matematica_funcoes',
    'matematica_geometria_espacial',
    'matematica_geometria_plana',
    'matematica-basica',
    'matematica-financeira',
    'quimica',
    'quimica-geral',
    'razao-proporcao',
    'redacao',
    'sociologia_contemporanea',
    'sociologia_eixos',
    'termologia',
    'zoologia'
];

// Cria automaticamente uma rota GET para cada página da lista
paginasConteudo.forEach((pagina) => {
    router.get(`/${pagina}`, (req, res) => {
        res.render(pagina);
    });
});

module.exports = router;