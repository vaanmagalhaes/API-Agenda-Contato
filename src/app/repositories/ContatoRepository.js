import prisma from "../database/index.js"; // Substitui a antiga conexão pelo novo caminho do prisma

class ContatoRepository {

    // Listar todos os contatos
    async findAll() {
        return await prisma.contato.findMany();
    }

    // Listar contato específico (Id)
    async findById(id) {
        return await prisma.contato.findUnique({
            where: { id: Number(id) }
        });
    }

    // Criar um contato
    async createContato(dados) {
        return await prisma.contato.create({
            data: dados
        });
    }

    // Atualizar um contato
    async updateContato(id, dados) {
        return await prisma.contato.update({
            where: { id: Number(id) },
            data: dados
        });
    }

    // Excluir um contato
    async deleteContato(id) {
        return await prisma.contato.delete({
            where: { id: Number(id) }
        });
    }
}

export default new ContatoRepository();