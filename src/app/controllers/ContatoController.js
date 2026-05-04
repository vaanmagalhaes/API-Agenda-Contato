import ContatoRepository from '../repositories/ContatoRepository.js';

class ContatoController {
    // 1. Criamos a instância aqui
    repository = new ContatoRepository();

    // 2. Usamos Arrow Functions (=>) para o "this" nunca sumir
    index = async (req, res) => {
        try {
            const row = await this.repository.findAll();
            if (row.length === 0) {
                return res.status(404).json({ message: 'Nenhum contato encontrado.' });
            }
            return res.status(200).json(row);
        } catch (erro) {
            console.error('ERRO NO INDEX:', erro); // <--- Isso vai mostrar o erro real no terminal
            return res.status(500).json({ message: 'Erro interno do servidor.' });
        }
    }

    show = async (req, res) => {
        const id = req.params.id;
        try {
            const row = await this.repository.findById(id);
            if (!row || row.length === 0) {
                return res.status(404).json({ message: 'Contato não encontrado.' });
            }
            return res.status(200).json(row[0]);
        } catch (erro) {
            console.error('ERRO NO SHOW:', erro);
            return res.status(500).json({ message: 'Erro interno do servidor.' });
        }
    }

    store = async (req, res) => {
        const params = req.body;
        try {
            await this.repository.createContato(params);
            return res.status(201).json({ message: 'Contato criado com sucesso.'});
        } catch (erro) {
            console.error('ERRO NO STORE:', erro);
            return res.status(500).json({ message: 'Erro interno do servidor.' });
        }
    }

    update = async (req, res) => {
        const id = req.params.id;
        const params = req.body;
        try {
            await this.repository.updateContato(id, params);
            return res.status(200).json({ message: 'Contato atualizado com sucesso.' });
        } catch (erro) {
            console.error('ERRO NO UPDATE:', erro);
            return res.status(500).json({ message: 'Erro interno do servidor.' });
        }
    }

    delete = async (req, res) => {
        const id = req.params.id;
        try {
            await this.repository.deleteContato(id);
            return res.status(200).json({ message: 'Contato excluído com sucesso.' });
        } catch (erro) {
            console.error('ERRO NO DELETE:', erro);
            return res.status(500).json({ message: 'Erro interno do servidor.' });
        }
    }
}

export default new ContatoController();