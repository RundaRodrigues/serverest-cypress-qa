import CadastroPage from '../pages/CadastroPage';
import LoginPage from '../pages/LoginPage';
import HomePage from '../pages/HomePage';
import { buildUser } from '../support/testData';

describe('ServeRest Frontend', () => {
  let usersToDelete;
  let productsToDelete;

  beforeEach(() => {
    usersToDelete = [];
    productsToDelete = [];
  });

  afterEach(() => {
    cy.wrap(productsToDelete).each(({ token, id }) => {
      cy.deleteProduct(token, id);
    });

    cy.wrap(usersToDelete).each((userId) => {
      cy.deleteUser(userId);
    });
  });

  it('realiza cadastro positivo de usuario pela tela publica', () => {
    const { nome, email, password } = buildUser();

    CadastroPage.visit().preencherFormulario({ nome, email, password }).submeter();

    CadastroPage.mensagemSucesso().should('be.visible');
    cy.location('pathname').should('eq', '/cadastrarusuarios');
    CadastroPage.campoEmail().should('have.value', email);

    const consultaPorEmail = `${Cypress.env('apiUrl')}/usuarios?email=${encodeURIComponent(email)}`;

    cy.request('GET', consultaPorEmail).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.quantidade).to.eq(1);
      expect(response.body.usuarios[0].nome).to.eq(nome);
      usersToDelete.push(response.body.usuarios[0]._id);
    });
  });

  it('exibe erro ao tentar autenticar com credenciais invalidas', () => {
    LoginPage.visit().login('usuario.inexistente@example.com', 'senha-invalida');

    LoginPage.mensagemErro().should('be.visible');
    cy.location('pathname').should('eq', '/login');
  });

  it('pesquisa produto dinamico e adiciona item na lista de compras', () => {
    cy.createUser({ administrador: 'true' }).then((admin) => {
      usersToDelete.push(admin.id);

      cy.loginApi(admin.email, admin.password).then((token) => {
        cy.createProduct(token).then((product) => {
          productsToDelete.push({ token, id: product.id });

          cy.createUser().then((customer) => {
            usersToDelete.push(customer.id);

            cy.loginFrontend(customer.email, customer.password);

            HomePage.logoutVisivel();
            HomePage.pesquisar(product.nome).adicionarNaListaDeCompras(product.nome);

            cy.location('pathname').should('eq', '/minhaListaDeProdutos');
            cy.get('[data-testid="shopping-cart-product-name"]').should('contain', product.nome);
            cy.contains('button', 'Adicionar no carrinho').should('be.visible');
          });
        });
      });
    });
  });
});
