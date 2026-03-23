let usuarios = [
    { id: 1, nome: "Ana", idade: 25 },
    { id: 2, nome: "João", idade: 30 }
];

// GET /usuarios
exports.listarUsuarios = (req, res) => {
    res.json(usuarios);
};

// GET /usuarios/:id
exports.buscarUsuario = (req, res) => {

    const id = parseInt(req.params.id);

    const usuario = usuarios.find(u => u.id === id);

    if (!usuario) {
        return res.status(404).json({
            erro: "Usuário não encontrado"
        });
    }

    res.json(usuario);
};

// POST /usuarios
exports.criarUsuario = (req, res) => {

    const { nome, idade } = req.body;

    if (!nome || !idade) {
        return res.status(400).json({
            erro: "nome e idade são obrigatórios"
        });
    }

    const novoUsuario = {
        id: usuarios.length + 1,
        nome,
        idade
    };

    usuarios.push(novoUsuario);

    res.status(201).json(novoUsuario);
};

// PUT /usuarios/:id
exports.atualizarUsuario = (req, res) => {

    const id = parseInt(req.params.id);

    const usuario = usuarios.find(u => u.id === id);

    if (!usuario) {
        return res.status(404).json({
            erro: "Usuário não encontrado"
        });
    }

    const { nome, idade } = req.body;

    if (nome) usuario.nome = nome;
    if (idade) usuario.idade = idade;

    res.json(usuario);
};

// DELETE /usuarios/:id
exports.removerUsuario = (req, res) => {

    const id = parseInt(req.params.id);

    const index = usuarios.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(404).json({
            erro: "Usuário não encontrado"
        });
    }

    usuarios.splice(index, 1);

    res.json({
        mensagem: "Usuário removido com sucesso"
    });
};