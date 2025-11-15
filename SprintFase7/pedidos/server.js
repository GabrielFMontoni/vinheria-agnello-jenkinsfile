const express = require("express");
const axios = require("axios");
//isntanciando o express 
const app = express();

const Port = 5002;

const BASE_URL = process.env.BASE_URL || 'http://localhost:5001';

app.get("/pedidos/:id", async(req, res) => {
		const produtoId = req.params.id;
		
		try{
			const urlProduto = `${BASE_URL}/api/produtos/${produtoId}`;
            const urlProduto2 = `${BASE_URL}/api/produtos/${parseInt(produtoId) + 1}`;
			console.log(`Microserviço PEDIDOS fazendo requisição para
			${urlProduto}`)
			
			const responseProduto = await axios.get(urlProduto);
            const responseProduto2 = await axios.get(urlProduto2);
			const dadosProdutos = responseProduto.data;
			const dadosProdutos2 = responseProduto2.data;

			const dadosCompletos = {
                pedidoId: produtoId,
                produtos:
				[dadosProdutos, dadosProdutos2]
			}
			res.json(dadosCompletos);
		}
		catch(error){
			console.error(`Microsserviço PEDIDOS erro ao se comunicar com 
			PRODUTO`)
			res.status(500).send("Erro ao obter detalhes do produto");
		}
})

//Executando o servidor
app.listen(Port, ()=>{
    console.log(`Microserviço Produto rodando na porta http://localhost:${Port}`);
})
