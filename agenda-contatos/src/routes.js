import { Router } from 'express';
import contatoRoutes from '.app/routes/contatoRoutes.js';

const router = Router();

router.get('/', (req, res) => {
    res.status(200).json({
        mensagem: 'Seja bem-vindo à API de Agenda de Contatos'
    })
})

router.use('/contatos', contatoRoutes);

export default router;