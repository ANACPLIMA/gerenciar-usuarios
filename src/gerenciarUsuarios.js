

const usuarios = [
    {
        nome: 'mateus',
        email:'mateus@feio.com.br'
    },
    {
        nome: 'marcos',
        email:'mateus@feio.com.br'
    },
    {

        nome: 'lucas',
        email:'mateus@feio.com.br'
    },
    {

        nome: 'joao',
        email:'mateus@feio.com.br'
    },
];

function retornarUsuarios() {
    return usuarios;
}

function adicionarNovoUsuario(nome) {
    usuarios.push(nome);
}


module.exports = {
    retornarUsuarios,
    adicionarNovoUsuario
}

