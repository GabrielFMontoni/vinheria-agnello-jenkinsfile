const express = require("express");

//isntanciando o express 
const app = express();

const Port = 5001;


//Rota Produto  utilizando a requisição get

app.get("/api/produtos/:id",(req,res)=>{
    const produtoId = req.params.id;

    //objeto dados Produto

    const dadosProduto ={
        id:produtoId,
        nome: `Produto Exemplo ${produtoId}`,
        preco:(10 + parseInt(produtoId))*10
    }
    console.log(`Microserviço Produto- Requisição REST para produto ${produtoId}recebida`)
    res.json(dadosProduto);
})

//Executando o servidor
app.listen(Port, ()=>{
    console.log(`Microserviço Produto rodando na porta http://localhost:${Port}`);
})
