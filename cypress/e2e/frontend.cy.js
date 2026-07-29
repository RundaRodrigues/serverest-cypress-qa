import CadastroPage from '../pages/CadastroPage';
import LoginPage from '../pages/LoginPage';
import HomePage from '../pages/HomePage';
import { buildUser } from '../support/testData';

describe('ServeRest Frontend', () => {
  it('realiza cadastro positivo de usuario pela tela publica', () => {
    const { nome, email, password } = buildUser();

    CadastroPage.visit()
      .preencherFormulario({ nome, email, password })
      .submeter();

    CadastroPage.mensagemSucesso().should('be.visible');
    cy.location('pathname').should('eq', '/cadastrarusuarios');
    CadastroPage.campoEmail().should('have.value', email);
  });

  it('exibe erro ao tentar autenticar com credenciais invalidas', () => {
    LoginPage.visit().login('usuario.inexistente@example.com', 'senha-invalida');

    LoginPage.mensagemErro().should('be.visible');
    cy.location('pathname').should('eq', '/login');
  });

  it('pesquisa produto existente e adiciona item na lista de compras', () => {
    cy.createUser().then((user) => {
      cy.loginFrontend(user.email, user.password);

      HomePage.logoutVisivel();
      HomePage.pesquisar('Logitech MX Vertical').adicionarNaListaDeCompras('Logitech MX Vertical');

      cy.location('pathname').should('eq', '/minhaListaDeProdutos');
      cy.get('[data-testid="shopping-cart-product-name"]').should('contain', 'Logitech MX Vertical');
      cy.contains('button', 'Adicionar no carrinho').should('be.visible');

      cy.deleteUser(user.id);
    });
  });
});
