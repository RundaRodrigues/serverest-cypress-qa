const timestamp = () => `${Date.now()}${Cypress._.random(1000, 9999)}`;

export const buildUser = (overrides = {}) => ({
  nome: `QA Senior ${timestamp()}`,
  email: `qa.senior.${timestamp()}@example.com`,
  password: 'Senha@123',
  administrador: 'false',
  ...overrides
});

export const buildProduct = (overrides = {}) => ({
  nome: `Produto Cypress ${timestamp()}`,
  preco: 125,
  descricao: 'Produto criado pela suite automatizada Cypress',
  quantidade: 7,
  ...overrides
});
