import express from 'express';
import cors from 'cors';
import contatoRoutes from './routes/contatoRoutes.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(contatoRoutes); 

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});

export default app;