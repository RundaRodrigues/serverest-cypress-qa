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
    // A aplicacao nao expoe data-testid no container do card, e ancorar na classe de estilo
    // `.card` deixaria o teste a merce de refatoracao de CSS. Em vez disso o metodo verifica
    // que a busca exibiu o produto esperado e que existe um unico botao de adicionar na
    // tela, o que remove qualquer ambiguidade sobre qual item esta sendo clicado.
    cy.contains(nomeProduto).should('be.visible');
    cy.get('[data-testid="adicionarNaLista"]').should('have.length', 1).click();

    return this;
  }
}

export default new HomePage();
