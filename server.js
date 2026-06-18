import { fastify } from 'fastify';
import { DatabaseMYSQL } from './database-mysql.js';
import 'dotenv/config';
const { PORT } = process.env;

console.log('Variáveis de ambiente carregadas:', { PORT });

const server = fastify();

server.get('/', async (request, reply) => {
  return { message: 'API server - Toy Story 2' };
});



// Criando uma instância da classe DatabaseMYSQL para 
// interagir com o banco de dados
const database = new DatabaseMYSQL();


// Rota para criar um novo vídeo, recebendo os dados no corpo 
// da requisição e usando o método create do database
server.post("/locadora", async (request, reply) => {
    const { nome_loja, periodo_aberto, quant_filmes, funcionarios_atuais } = request.body;
    await database.create({
        nome_loja,
        periodo_aberto,
        quant_filmes,
        funcionarios_atuais
    });
    console.log(await database.list());
    return reply.status(201).send();
})

// Rota para listar os vídeos, com opção de busca por título 
// usando query string e o método list do database
server.get("/locadora", async (request) => {
    const search = request.query.search;
    console.log(search);
    const locadora = await database.list(search);
    return locadora
})

// Rota para atualizar um vídeo específico, recebendo o 
// ID na URL e os dados no corpo da requisição, usando o 
// método update do database
server.put("/locadora/:id", async (request,reply) => {

    const locadoraId = request.params.id;
    const { nome_loja, periodo_aberto, quant_filme, funcionarios_atuais } = request.body;

    const locadora = await database.update(locadoraId, {
        nome_loja,
        periodo_aberto,
        quant_filme,
        funcionarios_atuais,
    });

    return reply.status(204).send();
})

// Rota para excluir um vídeo específico, recebendo o ID na 
// URL e usando o método delete do database
server.delete("/locadora/:id", async (request, reply) => {
    const locadoraId = request.params.id;
    await database.delete(locadoraId);
    return reply.status(204).send();
})

server.listen({port:PORT}, (err, address) => {
    if (err) {
        console.error(err);
        process.exit(1);
    }
    console.log(`Servidor rodando em ${address}`);
});






