const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios'); // Para fazer requisições HTTP (comunicação entre serviços)
const app = express();
const PORT = 8082;
// URL do serviço de clientes, utilizando o NOME DNS registrado:
const URL_CLIENTES = 'http://SRV-CLIENTES.lab.local:8081/api/clientes';

// Lista de pedidos em memória para simulação
let pedidos = [];

app.use(bodyParser.json());

// Endpoint 1: Obter todos os pedidos
app.get('/api/pedidos', (req, res) => {
    console.log(`[Pedidos] Requisição GET recebida de ${req.ip}`);
    res.status(200).json(pedidos);
});

// Endpoint 2: Criar um novo pedido (com validação no serviço de Clientes)
app.post('/api/pedidos', async (req, res) => {
    const novoPedido = req.body;
    const { clienteId, item } = novoPedido;

    if (!clienteId || !item) {
        return res.status(400).send({ mensagem: 'clienteId e item são obrigatórios.' });
    }

    // --- COMUNICAÇÃO ENTRE SERVIÇOS (Validação de Cliente) ---
    try {
        console.log(`[Pedidos] Tentando validar cliente ${clienteId} via DNS: ${URL_CLIENTES}`);
        
        // 1. O SRV-PEDIDOS consulta o SRV-CLIENTES pelo NOME DNS
        const response = await axios.get(URL_CLIENTES);
        const clienteExiste = response.data.find(c => c.id === clienteId);
        
        if (!clienteExiste) {
            console.log(`[Pedidos] FALHA: Cliente ${clienteId} não encontrado.`);
            return res.status(404).send({ mensagem: `Cliente ID ${clienteId} não encontrado no sistema de Cadastro.` });
        }
        
        console.log(`[Pedidos] SUCESSO: Cliente ${clienteId} validado: ${clienteExiste.nome}.`);

    } catch (error) {
        // Se a chamada falhar (ex: SRV-CLIENTES está fora do ar, ou DNS não resolve)
        console.error(`[Pedidos] ERRO de comunicação com serviço de Clientes:`, error.message);
        return res.status(503).send({ mensagem: 'Serviço de Cadastro de Clientes indisponível. Tente novamente mais tarde.' });
    }
    
    // 2. Se a validação for bem-sucedida, cria o pedido
    novoPedido.id = pedidos.length + 101;
    novoPedido.data = new Date().toISOString();
    pedidos.push(novoPedido);

    res.status(201).json(novoPedido);
});

// Inicia o servidor
app.listen(PORT, () => {
    console.log(`Serviço de Criação de Pedidos rodando na porta ${PORT}`);
    console.log(`Acesse: http://SRV-PEDIDOS.lab.local:${PORT}/api/pedidos`);
});
