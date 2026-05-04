import { Router } from 'express';
import ContatoController from '../app/controllers/ContatoController.js';
import AuthController from '../app/controllers/AuthController.js';
import authMiddleware from '../app/middlewares/authMiddleware.js';

const router = Router();


router.get('/', (req, res) => {
    res.status(200).json({ message: 'API Agenda Online!' });
});


router.post('/register', AuthController.registrar);
router.post('/login', AuthController.login);


router.get('/contatos', authMiddleware, ContatoController.index);
router.get('/contatos/:id', authMiddleware, ContatoController.show);
router.post('/contatos', authMiddleware, ContatoController.store);
router.put('/contatos/:id', authMiddleware, ContatoController.update);
router.delete('/contatos/:id', authMiddleware, ContatoController.delete);

export default router;