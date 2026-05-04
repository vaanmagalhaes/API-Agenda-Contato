import { Router } from 'express';
import contatoRoutes from './contatoRoutes.js';
import AuthController from '../app/controllers/AuthController.js';

const router = Router();

router.get('/', (req, res) => {
    res.status(200).json({ mensagem: 'Seja bem-vindo à API de Agenda de Contatos' });
});

router.post('/register', AuthController.registrar);
router.post('/login', AuthController.login);

router.use(contatoRoutes); 

export default router;