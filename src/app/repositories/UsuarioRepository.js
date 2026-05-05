import prisma from "../database/index.js"; // Novo caminho para a conexão com o prisma

class UsuarioRepository {

    // Criar um novo usuário
    async create(dados) {
        return await prisma.usuario.create({
            data: dados
        });
    }

    // Buscar usuário por e-mail
    async findByEmail(email) {
        return await prisma.usuario.findUnique({
            where: { email: email }
        });
    }

    // Buscar por ID
    async findById(id) {
        return await prisma.usuario.findUnique({
            where: { id: Number(id) }
        });
    }

}

export default new UsuarioRepository();