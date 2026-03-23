const express = require('express');
const usuariosRoutes = require('./routes/usuarios');

const app = express();
const PORT = 3000;

app.use(express.json());

// usar rotas de usuários
app.use('/usuarios', usuariosRoutes);

app.get('/', (req, res) => {
    res.send("API do Ian");
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});