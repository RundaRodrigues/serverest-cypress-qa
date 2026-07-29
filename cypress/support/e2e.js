import './commands';
import { limparMassaCriada } from './testDataRegistry';

afterEach(() => {
  limparMassaCriada();
});
