import conexao from "../database/index.js";

class UsuarioRepository {
    async executarQuery(sql, params = []) {
        try {
            const [rows] = await conexao.query(sql, params);
            return rows;
        } catch (erro) {
            console.error('Erro na query de usuário:', erro.message);
            throw erro;
        }
    }

    // Para o cadastro (Register)
    async create(usuario) {
        const sql = 'INSERT INTO usuarios SET ?';
        return await this.executarQuery(sql, usuario);
    }

    // Para o login (procurar por email)
    async findByEmail(email) {
        const sql = 'SELECT * FROM usuarios WHERE email = ?';
        const result = await this.executarQuery(sql, [email]);
        return result[0]; // Retorna o primeiro usuário encontrado
    }
}

export default UsuarioRepository;