require('dotenv').config();
const express = require('express');
const session = require('express-session');
const methodOverride = require('method-override');
const path = require('path');

require('./database/db');

const { estaAutenticado } = require('./middlewares/authMiddleware');
const authRoutes = require('./routes/authRoutes');
const questaoRoutes = require('./routes/questaoRoutes');
const cronogramaRoutes = require('./routes/cronogramaRoutes');
const paginasRoutes = require('./routes/paginasRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Libera o CSS e JS antes da trava de login para a tela login.ejs carregar estilizada
app.use(express.static(path.join(__dirname, 'public')));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));

app.use(session({
    secret: process.env.SESSION_SECRET || 'enempro-chave-secreta',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 * 2 }
}));

app.use((req, res, next) => {
    res.locals.usuario = req.session.usuario || null;
    next();
});

// 1. Rotas públicas (únicas acessíveis sem estar logado)
app.use('/', authRoutes);

// 2. Trava global: bloqueia TODO o restante do site se não houver login
app.use(estaAutenticado);

// 3. Rotas protegidas (só abrem após autenticação)
app.use('/', questaoRoutes);
app.use('/', cronogramaRoutes);
app.use('/', paginasRoutes);

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});