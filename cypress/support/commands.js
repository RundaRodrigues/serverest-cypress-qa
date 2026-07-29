import { buildUser, buildProduct } from './testData';
import { registrarUsuario, registrarProduto } from './testDataRegistry';
import LoginPage from '../pages/LoginPage';

const apiUrl = () => Cypress.env('apiUrl');

Cypress.Commands.add('createUser', (overrides = {}) => {
  const user = buildUser(overrides);

  return cy
    .request({
      method: 'POST',
      url: `${apiUrl()}/usuarios`,
      body: user
    })
    .then((response) => {
      expect(response.status).to.eq(201);
      registrarUsuario(response.body._id);

      return { ...user, id: response.body._id };
    });
});

Cypress.Commands.add('deleteUser', (userId) => {
  if (!userId) {
    return cy.wrap(null);
  }

  return cy.request({
    method: 'DELETE',
    url: `${apiUrl()}/usuarios/${userId}`,
    failOnStatusCode: false
  });
});

Cypress.Commands.add('loginApi', (email, password) => {
  return cy
    .request({
      method: 'POST',
      url: `${apiUrl()}/login`,
      body: { email, password }
    })
    .then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.authorization).to.match(/^Bearer\s.+/);

      return response.body.authorization;
    });
});

Cypress.Commands.add('createProduct', (token, overrides = {}) => {
  const product = buildProduct(overrides);

  return cy
    .request({
      method: 'POST',
      url: `${apiUrl()}/produtos`,
      headers: {
        Authorization: token
      },
      body: product
    })
    .then((response) => {
      expect(response.status).to.eq(201);
      registrarProduto(token, response.body._id);

      return { ...product, id: response.body._id };
    });
});

Cypress.Commands.add('deleteProduct', (token, productId) => {
  if (!productId) {
    return cy.wrap(null);
  }

  return cy.request({
    method: 'DELETE',
    url: `${apiUrl()}/produtos/${productId}`,
    headers: {
      Authorization: token
    },
    failOnStatusCode: false
  });
});

// Provisiona um produto em um unico passo: cria o administrador, autentica na API e
// cadastra o produto. Usado quando o produto e pre-condicao do teste, nao o objeto de
// verificacao, evitando varios niveis de callback no spec.
Cypress.Commands.add('provisionarProduto', (overrides = {}) => {
  return cy.createUser({ administrador: 'true' }).then((admin) =>
    cy.loginApi(admin.email, admin.password).then((token) =>
      cy.createProduct(token, overrides).then((product) => ({
        admin,
        token,
        product
      }))
    )
  );
});

Cypress.Commands.add('loginFrontend', (email, password) => {
  LoginPage.visit().login(email, password);
});
