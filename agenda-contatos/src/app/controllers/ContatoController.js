import conexao from '../database/index.js';
import ContatoRepository from '../repositories/ContatoRepository.js';

class ContatoController {

    //Função helper
    async executarQuery(sql, params = []) {
        try {
            const [rows] = await conexao.query(sql, params);
            return rows;
        } catch (erro) {
            console.error('Erro na query:', erro);
            throw erro;
        }
    }

    //Listar todos os contatos
    async index(req, res) {
        try {
            const row = await ContatoRepository.findAll();
            if (row.length === 0) {
                res.status(404).json({ message: 'Nenhum contato encontrado.' });
            } else {
                res.status(200).json(row);
            }
        } catch (erro) {
            res.status(500).json({ message: 'Erro interno do servidor.' });
        }
    }

    //Listar um contato específico (por id)
    async show(req, res) {
        const id = req.params.id;
        try {
            const row = await ContatoRepository.findById(id);
            if (row.length === 0) {
                res.status(404).json({ message: 'Contato não encontrado.' });
            } else {
                res.status(200).json(row[0]);
            }
        } catch (erro) {
            res.status(500).json({ message: 'Erro interno do servidor.' });
        }
        }

    //Criar um novo contato
    async store(req, res) {
        const params = req.body;
        try {
            const result = await ContatoRepository.create(params);
            res.status(201).json({ message: 'Contato criado com sucesso.'});
        } catch (erro) {
            res.status(500).json({ message: 'Erro interno do servidor.' });
        }
    }

    //Atualizar um contato existente
    async update(req, res) {
        const id = req.params.id;
        const params = req.body;
        try {
            const result = await ContatoRepository.update(id, params);
            res.status(200).json({ message: 'Contato atualizado com sucesso.' });
        } catch (erro) {
            res.status(500).json({ message: 'Erro interno do servidor.' });
        }
    }

    //Excluir um contato
    async delete(req, res) {
        const id = req.params.id;
        try {
            const result = await ContatoRepository.delete(id);
            res.status(200).json({ message: 'Contato excluído com sucesso.' });
        } catch (erro) {
            res.status(500).json({ message: 'Erro interno do servidor.' });
        }
}
}

export default new ContatoController;