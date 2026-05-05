import AuthController from '../app/controllers/AuthController.js'; 

export async function userRoutes(app) {
    app.post('/register', AuthController.registrar);
    app.post('/login', AuthController.login);
}