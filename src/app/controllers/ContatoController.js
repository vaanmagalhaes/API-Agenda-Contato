import ContatoRepository from '../repositories/ContatoRepository.js';

class ContatoController {
    repository = ContatoRepository;

    index = async (request, reply) => { // Fastify usa (request, reply)
        try {
            const rows = await this.repository.findAll();
            if (rows.length === 0) {
                // No Fastify, .status() vira .code() e .json() vira .send()
                return reply.code(404).send({ message: 'Nenhum contato encontrado.' });
            }
            return rows; 
        } catch (erro) {
            console.error('ERRO NO INDEX:', erro);
            return reply.code(500).send({ message: 'Erro interno do servidor.' });
        }
    }

    show = async (request, reply) => {
        const id = request.params.id; // O acesso aos parâmetros continua igual
        try {
            const row = await this.repository.findById(id);
            if (!row) {
                return reply.code(404).send({ message: 'Contato não encontrado.' });
            }
            return row;
        } catch (erro) {
            console.error('ERRO NO SHOW:', erro);
            return reply.code(500).send({ message: 'Erro interno do servidor.' });
        }
    }

    store = async (request, reply) => {
        const params = request.body; // O corpo da requisição continua em request.body
        try {
            await this.repository.createContato(params);
            return reply.code(201).send({ message: 'Contato criado com sucesso.'});
        } catch (erro) {
            console.error('ERRO NO STORE:', erro);
            return reply.code(500).send({ message: 'Erro interno do servidor.' });
        }
    }

    update = async (request, reply) => {
        const id = request.params.id;
        const params = request.body;
        try {
            const existe = await this.repository.findById(id);
            if(!existe) return reply.code(404).send({ message: 'Não encontrado.' });

            await this.repository.updateContato(id, params);
            return reply.code(200).send({ message: 'Contato atualizado com sucesso.' });
        } catch (erro) {
            console.error('ERRO NO UPDATE:', erro);
            return reply.code(500).send({ message: 'Erro interno do servidor.' });
        }
    }

    delete = async (request, reply) => {
        const id = request.params.id;
        try {
            const existe = await this.repository.findById(id);
            if(!existe) return reply.code(404).send({ message: 'Não encontrado.' });

            await this.repository.deleteContato(id);
            return reply.code(200).send({ message: 'Contato excluído com sucesso.' });
        } catch (erro) {
            console.error('ERRO NO DELETE:', erro);
            return reply.code(500).send({ message: 'Erro interno do servidor.' });
        }
    }
}

export default new ContatoController();