const express = require("express")

const app = express()

app.use(express.json())

app.post("/npc",(req,res)=>{

const message = req.body.message
const personality = req.body.personality

let reply = "Olá"

if(personality === "irritado"){
reply = "O que você quer?"
}

if(personality === "gentil"){
reply = "Olá! Como posso ajudar?"
}

if(personality === "alegre"){
reply = "OI AMIGO!!!"
}

if(personality === "sabiao"){
reply = "Uma pergunta interessante."
}

if(personality === "tristonho"){
reply = "Oi..."
}

res.json({
reply:reply
})

})

app.listen(3000,()=>{
console.log("Servidor rodando na porta 3000")
})
