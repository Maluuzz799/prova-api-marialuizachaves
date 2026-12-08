const express = require('express');
const app = express();
app.use(express.json());

let produtos = [
    {id: 1, nome: "base", preco: 150},
    {id: 2, nome: "paleta dior", preco: 200},
    {id: 3, nome: " lip gloss", preco: 40}
];

let proximoId = 4;

app.get('/produtos', (req, res) => {
    const produtosOrdenados = [...produtos].sort((a, b) => a.preco - b.preco);
    res.status(200).json(produtosOrdenados);
});

app.get('/produtos/:id', (req, res) => {
    const id = Number(req.params.id);
    let posicao = -1;

    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].id === id) {
            posicao = i;
            break;
        }
    }

    if (posicao !== -1) {
        res.status(200).json(produtos[posicao]);
    } else {
        res.status(404).json({ message: "Produto não encontrado" });
    }
});

app.post('/produtos', (req, res) => {
    let novoProduto = {
        id: proximoId,
        nome: req.body.nome,
        preco: req.body.preco,
        promocao: req.body.preco < 100
    };

    proximoId++;
    produtos.push(novoProduto);

    res.status(201).json(novoProduto);
});

app.delete('/produtos/:id', (req, res) => {
    let id = Number(req.params.id);
    let posicao = -1;

    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].id === id) {
            posicao = i;
            break;
        }
    }

    if (posicao !== -1) {
        produtos.splice(posicao, 1);
        res.status(200).json({ message: "Produto removido" });
    } else {
        res.status(404).json({ message: "Produto não encontrado" });
    }
});

app.listen(3000, () => {
    console.log("API rodando em http://localhost:3000");
});