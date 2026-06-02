import { getDependency } from '../dependency.js';

export function configureUserRouter(router) {
  console.log('Configurando rutas de usuario');
  router.get('/users', (req, res) => {
    const userService = getDependency('userService');
    const users = userService.getList();
    res.json(users.map(user => ({ name: user.name })));
  });
  
  router.post('/users', (req, res) => { 
    const userService = getDependency('userService');
    const { name, password } = req.body;

    res.status(201).json(newUser);
  });
}