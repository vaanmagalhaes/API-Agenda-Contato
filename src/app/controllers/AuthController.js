import UsuarioRepository from '../repositories/UsuarioRepository.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

class AuthController {
    repository = UsuarioRepository;
    SECRET = 'minha_chave_secreta_super_safe'; 

    registrar = async (request, reply) => {
        const { nome, email, senha } = request.body;
        try {
            const senhaCriptografada = await bcrypt.hash(senha, 10);
            
            await this.repository.create({ 
                nome, 
                email, 
                senha: senhaCriptografada 
            });

            // Ajustado para .code().send()
            return reply.code(201).send({ message: 'Usuário cadastrado com sucesso!' });
        } catch (erro) {
            console.error('Erro no registro:', erro);
            return reply.code(500).send({ message: 'Erro ao cadastrar usuário.' });
        }
    }

    login = async (request, reply) => {
        const { email, senha } = request.body;
        try {
            const usuario = await this.repository.findByEmail(email);

            if (!usuario) {
                return reply.code(401).send({ message: 'E-mail ou senha inválidos.' });
            }

            const senhaValida = await bcrypt.compare(senha, usuario.senha);

            if (!senhaValida) {
                return reply.code(401).send({ message: 'E-mail ou senha inválidos.' });
            }

            const token = jwt.sign({ id: usuario.id }, this.SECRET, { expiresIn: '1h' });

            // Ajustado para o padrão de resposta do Fastify
            return reply.code(200).send({ 
                auth: true, 
                token: token,
                user: { nome: usuario.nome, email: usuario.email }
            });
        } catch (erro) {
            console.error('Erro no login:', erro);
            return reply.code(500).send({ message: 'Erro ao realizar login.' });
        }
    }
}

export default new AuthController();