import { buildUser, buildProduct } from './testData';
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

Cypress.Commands.add('loginFrontend', (email, password) => {
  LoginPage.visit().login(email, password);
});
