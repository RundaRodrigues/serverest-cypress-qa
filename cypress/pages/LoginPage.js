class LoginPage {
  visit() {
    cy.visit('/login');
    return this;
  }

  login(email, password) {
    cy.get('[data-testid="email"]').should('be.visible').clear();
    cy.get('[data-testid="email"]').type(email);
    cy.get('[data-testid="senha"]').clear();
    cy.get('[data-testid="senha"]').type(password, { log: false });
    cy.get('[data-testid="entrar"]').click();
    return this;
  }

  mensagemErro() {
    return cy.contains('Email e/ou senha inválidos');
  }
}

export default new LoginPage();
