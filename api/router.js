//configura las rutas principales y delega a los routers específicos de cada módulo
import { configureUserRouter } from './user_router.js';

export function configureRouter(router) {
  console.log('Configurando rutas principales');
  configureUserRouter(router);
}