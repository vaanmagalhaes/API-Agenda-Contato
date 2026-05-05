import 'dotenv/config';
import Fastify from "fastify";
import { userRoutes } from './src/routes/userRoutes.js';
import { contactRoutes } from './src/routes/contactRoutes.js';

const app = Fastify({ logger: true });

// Registrando as rotas com prefixo:
// O 'prefix' é uma jogada de mestre do Fastify, que permite organizar as rotas de forma elegante. 
// Dentro do arquivo de rotas, não é preciso escrever "/users/login", basta escrever "/login".
app.register(userRoutes, { prefix: '/users' });
app.register(contactRoutes, { prefix: '/contacts' });

// Iniciando o servidor
app.listen({ port: 3000 }, (err, address) => {
  if (err) {
    app.log.error(err);
    process.exit(1);
  } else {
    app.log.info(`Server listening at ${address}`);
    console.log(`Servidor rodando com Fastify na porta 3000!`);
  }
});