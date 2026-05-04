import conexao from '../database/index.js';
import ContatoRepository from '../repositories/ContatoRepository.js';

class ContatoController {
    // Instancia o repositório uma única vez para a classe
    repository = new ContatoRepository();

    // Listar todos os contatos
    index = async (req, res) => {
        try {
            // Agora o 'this' funciona perfeitamente com arrow function
            const row = await this.repository.findAll();
            
            if (row.length === 0) {
                return res.status(404).json({ message: 'Nenhum contato encontrado.' });
            }
            
            return res.status(200).json(row);
        } catch (erro) {
            console.error('Erro no index:', erro);
            return res.status(500).json({ message: 'Erro interno do servidor.' });
        }
    }

    // Listar um contato específico (por id)
    show = async (req, res) => {
        const id = req.params.id;
        try {
            const row = await this.repository.findById(id);
            
            if (!row || row.length === 0) {
                return res.status(404).json({ message: 'Contato não encontrado.' });
            }
            
            return res.status(200).json(row[0]);
        } catch (erro) {
            console.error('Erro no show:', erro);
            return res.status(500).json({ message: 'Erro interno do servidor.' });
        }
    }

    // Criar um novo contato
    store = async (req, res) => {
        const params = req.body;
        try {
            // Nome do método ajustado para bater com seu Repository
            await this.repository.createContato(params);
            return res.status(201).json({ message: 'Contato criado com sucesso.' });
        } catch (erro) {
            console.error('Erro no store:', erro);
            return res.status(500).json({ message: 'Erro interno do servidor.' });
        }
    }

    // Atualizar um contato existente
    update = async (req, res) => {
        const id = req.params.id;
        const params = req.body;
        try {
            // Nome do método ajustado para bater com seu Repository
            await this.repository.updateContato(id, params);
            return res.status(200).json({ message: 'Contato atualizado com sucesso.' });
        } catch (erro) {
            console.error('Erro no update:', erro);
            return res.status(500).json({ message: 'Erro interno do servidor.' });
        }
    }

    // Excluir um contato
    delete = async (req, res) => {
        const id = req.params.id;
        try {
            // Nome do método ajustado para bater com seu Repository
            await this.repository.deleteContato(id);
            return res.status(200).json({ message: 'Contato excluído com sucesso.' });
        } catch (erro) {
            console.error('Erro no delete:', erro);
            return res.status(500).json({ message: 'Erro interno do servidor.' });
        }
    }
}

// Exporta uma instância pronta da classe
export default new ContatoController();