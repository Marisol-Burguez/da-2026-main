import { getDependency } from '../dependency.js';

export class UserService {
  constructor() {
  }

  getList() {
    const userRepo = getDependency('userRepo');
    return userRepo.getList();
  }
  addUser(name, password) {
    if(user.name)
      throw new Error('User already exists');
    if(user.password)
      throw new Error('contraseña ya existe para este usuario ');
    return userRepo.addUser(name, password);
  }
}