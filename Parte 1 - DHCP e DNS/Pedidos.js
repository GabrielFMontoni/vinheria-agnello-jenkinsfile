const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const PORT = 8081;

app.use(bodyParser.json());

// Endpoint 1: Obter todos os clientes
app.get('/api/clientes', (req, res) => {
    console.log(`[Clientes] Requisição GET recebida de ${req.ip}`);
    res.status(200).json(clientes);
});

// Endpoint 2: Cadastrar um novo cliente
app.post('/api/clientes', (req, res) => {
    const novoCliente = req.body;
    if (!novoCliente.nome || !novoCliente.email) {
        return res.status(400).send({ mensagem: 'Nome e email são obrigatórios.' });
    }
    novoCliente.id = clientes.length + 1;
    clientes.push(novoCliente);
    console.log(`[Clientes] Novo cliente cadastrado: ${novoCliente.nome}`);
    res.status(201).json(novoCliente);
});

// Inicia o servidor
app.listen(PORT, () => {
    console.log(`Serviço de Cadastro de Clientes rodando na porta ${PORT}`);
    console.log(`Acesse: http://SRV-CLIENTES.lab.local:${PORT}/api/clientes`);
});