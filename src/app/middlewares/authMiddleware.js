import jwt from 'jsonwebtoken';

const authMiddleware = (req, res, next) => {
    // 1. Pega o token enviado no cabeçalho 'Authorization'
    const authHeader = req.headers.authorization;

    // 2. Verifica se o cabeçalho existe
    if (!authHeader) {
        return res.status(401).json({ message: 'Token não fornecido.' });
    }

    // Geralmente o token vem no formato "Bearer <token>", então limpamos:
    const partes = authHeader.split(' ');
    const token = partes.length === 2 ? partes[1] : authHeader;

    // 3. Valida o token com a senha secreta. Se for inválido ou expirado, retorna erro.
    const SECRET = 'minha_chave_secreta_super_safe'; 

    jwt.verify(token, SECRET, (erro, decoded) => {
        if (erro) {
            return res.status(401).json({ message: 'Token inválido ou expirado.' });
        }

        // 4. Se estiver tudo OK, guarda o ID do usuário na requisição
        // Isso permite que o Controller saiba QUEM está logado
        req.usuarioId = decoded.id;

        // 5. O comando next() diz: "Pode passar para o Controller!"
        next();
    });
};

export default authMiddleware;