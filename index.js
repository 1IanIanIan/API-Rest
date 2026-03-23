const express = require('express'); // importa o Express
const app = express();              // cria a aplicação

const PORT = 3000;

// Middleware para ler JSON no corpo da requisição
app.use(express.json());


//"Banco de dados" em memória

let usuarios = [
    { id: 1, nome: 'Ana', idade: 25},
    { id: 2, nome: 'João', idade: 30},
];

// Rota inicial
app.get('/', (req, res) => {
    res.send('API do Ian!');
});

//GET/usuarios
//Lista todos os usuários
app.get('/usuarios', (req, res) => {
    res.json(usuarios);
});

//GET/usuarios/:id
//Busca usuário por ID
app.get('/usuarios/:id',(req,res) => {
    const id = parseInt(req.params.id);
    const usuario = usuarios.find(u => u.id === id);

    if(!usuario){
        return res.status(404).json({
            erro: "Usuário não encontrado"
        });
    }
    res.json(usuario);
});

// Rota POST para adicionar usuário
app.post('/usuarios', (req, res) => {
    const {nome,idade} = req.body;

    //validar
    if(!nome || !idade){
        return res.status(400).json({
            erro:"nome e idade são obrigatórios"
        });
    }
    const novoUsuario = {
        id: usuarios.length + 1,
        nome,
        idade,
    };
    usuarios.push(novoUsuario);
    res.status(201).json(novoUsuario);
});

//PUT para atualizar usuário

app.put('/usuarios/:id', (req,res) => {
    const id = parseInt(req.params.id);
    const usuario = usuarios.find(u => u.id === id);

    if(!usuario){
        return res.status(404).json({
            erro: "usuário não encontrado"
        })
    }
    const {nome, idade} = req.body;
    if(nome) usuario.nome = nome;
    if(idade) usuario.idade = idade;

    res.json(usuario);
});

//DELETE - remover usuário

app.delete('/usuarios/:id', (req,res) => {
    const id = parseInt(req.params.id);
    const index = usuarios.findIndex(u => u.id === id);

    if(index === -1){
        return res.status(404).json({
            erro:"Usuário não encontrado"
        });
    }
    usuarios.splice(index,1);
    res.json({
        mensagem: "Usuário removido com sucesso"
    });
});

// Inicia o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});