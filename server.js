import app from './src/index.js';
import conexao from './agenda-contatos/src/app/database/index.js';
const port = 3000;

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});