import UsuarioRepository from '../repositories/UsuarioRepository.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

class AuthController {
    // Instanciando o Repository para não precisar do SQL direto aqui no Controller
    // O Repository é a ponte entre o Controller e o banco de dados, mantendo a lógica de acesso aos dados organizada e separada da lógica de negócios do Controller.
    repository = new UsuarioRepository();
    
    // A SECRET é a "chave mestre" que assina o token. 
    // Sem ela, ninguém consegue falsificar um acesso à minha API.
    SECRET = 'minha_chave_secreta_super_safe'; 

    // Rota de Cadastro: Transforma a senha em hash e salva
    registrar = async (req, res) => {
        const { nome, email, senha } = req.body;
        try {
            // Jamais salvar uma senha pura. O hash com '10' (salt) cria uma camada 
            // de segurança que levaria anos para ser quebrada.
            const senhaCriptografada = await bcrypt.hash(senha, 10);
            
            // Envia os dados prontos para o Repository fazer o INSERT
            await this.repository.create({ 
                nome, 
                email, 
                senha: senhaCriptografada 
            });

            return res.status(201).json({ message: 'Usuário cadastrado com sucesso!' });
        } catch (erro) {
            console.error('Erro no registro:', erro);
            return res.status(500).json({ message: 'Erro ao cadastrar usuário.' });
        }
    }

    // Rota de Login: Verifica se o usuário é quem diz ser e entrega o token
    login = async (req, res) => {
        const { email, senha } = req.body;
        try {
            // Primeiro: O e-mail existe no banco?
            const usuario = await this.repository.findByEmail(email);

            if (!usuario) {
                // Usar a mesma mensagem para e-mail ou senha 
                // para não dar pistas sobre quais e-mails existem no banco.
                return res.status(401).json({ message: 'E-mail ou senha inválidos.' });
            }

            // Segundo: A senha digitada bate com o hash salvo no banco?
            // O bcrypt faz essa comparação matematicamente pra você.
            const senhaValida = await bcrypt.compare(senha, usuario.senha);

            if (!senhaValida) {
                return res.status(401).json({ message: 'E-mail ou senha inválidos.' });
            }

            // Terceiro: Tudo certo! Gerar o JWT (o comprovante de login).
            // Ele irá guardar o ID do usuário e expira em 1 hora por segurança.
            const token = jwt.sign({ id: usuario.id }, this.SECRET, { expiresIn: '1h' });

            // Retornamos o token para o cliente guardar
            return res.status(200).json({ 
                auth: true, 
                token: token,
                user: { nome: usuario.nome, email: usuario.email }
            });
        } catch (erro) {
            console.error('Erro no login:', erro);
            return res.status(500).json({ message: 'Erro ao realizar login.' });
        }
    }
}

// Exportamos a instância pronta para as rotas usarem
export default new AuthController();