class CadastroPage {
  visit() {
    cy.visit('/cadastrarusuarios');
    return this;
  }

  preencherFormulario({ nome, email, password }) {
    cy.get('[data-testid="nome"]').should('be.visible').type(nome);
    cy.get('[data-testid="email"]').type(email);
    cy.get('[data-testid="password"]').type(password, { log: false });

    return this;
  }

  submeter() {
    cy.get('[data-testid="cadastrar"]').click();
    return this;
  }

  mensagemSucesso() {
    return cy.contains('Cadastro realizado com sucesso', { timeout: 10000 });
  }

  campoEmail() {
    return cy.get('[data-testid="email"]');
  }
}

export default new CadastroPage();
