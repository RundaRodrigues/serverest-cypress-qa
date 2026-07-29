const { defineConfig } = require('cypress');

require('dotenv').config();

// Os valores do .env sao opcionais: os defaults apontam para os ambientes publicos do
// ServeRest, para que a suite rode logo apos o clone e tambem no CI, onde nao existe .env.
const frontendUrl = process.env.FRONTEND_URL || 'https://front.serverest.dev';
const apiUrl = process.env.API_URL || 'https://serverest.dev';
const userPassword = process.env.USER_PASSWORD || 'Senha@123';

module.exports = defineConfig({
  e2e: {
    baseUrl: frontendUrl,
    env: {
      apiUrl,
      userPassword
    },
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    video: false,
    screenshotOnRunFailure: true,
    defaultCommandTimeout: 15000,
    requestTimeout: 30000,
    responseTimeout: 30000,
    retries: {
      runMode: 1,
      openMode: 0
    },
    viewportWidth: 1366,
    viewportHeight: 768
  }
});
