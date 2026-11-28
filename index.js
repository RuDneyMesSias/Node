const express = require('express');
const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';
const ENV = process.env.NODE_ENV || 'development';

// Estou dizendo para o Express usar o EJS como View engine
app.set('view engine', 'ejs');
app.use(express.static('public'));

// Rotas 
app.get("/", (req, res) => {
    res.render('home')
})

// Ejs em pasta dentro da views
app.get("/variaveis", (req, res) => {
    var nome = "Rudney Messias";
    var lang = "JavaScript";
    res.render("principal/variaveis", {
        nome: nome,
        lang: lang,
        empresa: "Guia do Programador",
        inscritos: 8000
    });
});

// Variáveis 
app.get("/:nome/:lang", (req, res) => {
    var nome = req.params.nome;
    var lang = req.params.lang;
    var exibirif = false;

    var produtos = [
        { nome: "Doritos", preco: 3.14 },
        { nome: "Coca-cola", preco: 5 },
        { nome: "Leite", preco: 1.45 },
        { nome: "carne", preco: 15.60 },
        { nome: "sorvete", preco: 19 },
    ]
    res.render("principal/variaveis", {
        nome: nome,
        lang: lang,
        empresa: "Guia do programador",
        inscritos: 8000,
        msg: exibirif,
        produtos: produtos
    });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor Express: http://[${ENV}] ${HOST}:${PORT}`);
});