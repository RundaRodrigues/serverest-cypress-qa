class HomePage {
  logoutVisivel() {
    return cy.get('[data-testid="logout"]', { timeout: 10000 }).should('be.visible');
  }

  pesquisar(termo) {
    cy.get('[data-testid="pesquisar"]').should('be.visible').type(termo);
    cy.get('[data-testid="botaoPesquisar"]').click();
    return this;
  }

  adicionarNaListaDeCompras(nomeProduto) {
    cy.contains('.card', nomeProduto)
      .should('be.visible')
      .within(() => {
        cy.get('[data-testid="adicionarNaLista"]').click();
      });
    return this;
  }
}

export default new HomePage();
