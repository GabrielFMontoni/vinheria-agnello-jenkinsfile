require("dotenv").config();
const express = require("express");
const jwt = require("jsonwebtoken");

const SECRET_KEY = process.env.SECRET_KEY;
const Port = 5000;

//verificaçaõ de segurança

if(!SECRET_KEY){
    console.error("Erro o SECRET_KEY não esta definida nas variaveis")
    process.exit(1);
}

const app = express();
app.use(express.json());

//Rota Login

app.post("/login",(req,res)=>{

    const {username,password}=req.body;

    if( username ==="Sprint7Admin" && password ==="123456"){
        const usuario ={
            userId: 1,
            username:"Sprint7",
            role:"admin"
        }
        const token = jwt.sign(usuario,SECRET_KEY,{expiresIn:"1h"});
        console.log("token gerado com sucesso")
        return res.json({ token: token });
    }
    res.status(401).send("Usuario/Senha Inválidos")
})

//função verificar token
function verificarToken(req,res,next){

    const autHHeader = req.headers["authorization"];
    const token =autHHeader && autHHeader.split(' ')[1];

    //validação
    if(token == null){
        return res.sendStatus(401);
    }

    //tenta verificar o token usando a chave secreta
    jwt.verify(token,SECRET_KEY,(error,user)=>{
        if(error){
            console.log("[AUTENTICAÇAO] token inválido ou expirado");
            return res.sendStatus(403);
        }
        req.user = user;
        next();
    })
}

//Rota Perfil

app.get("/perfil",verificarToken,(req,res)=>{
    res.json({
        mensagem:"Acesso permito à rota protegida",
        usuario:req.user
    })
})

//Executando o servidor

app.listen(Port,()=>{
    console.log(`Microservico AUTENTICAÇAO rodando na porta http://localhost:${Port}`)
})