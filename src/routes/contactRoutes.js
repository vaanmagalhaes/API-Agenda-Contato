import ContatoController from '../app/controllers/ContatoController.js';
import authMiddleware from '../app/middlewares/authMiddleware.js';

export async function contactRoutes(app) {
    
    // Listar todos os contatos
    app.get('/', ContatoController.index);

    // Listar contato específico
    app.get('/:id', ContatoController.show);

    // Criar um contato
    app.post('/', ContatoController.store);

    // Atualizar um contato
    app.put('/:id', ContatoController.update);

    // Excluir um contato
    app.delete('/:id', ContatoController.delete);
}