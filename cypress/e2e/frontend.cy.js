import CadastroPage from '../pages/CadastroPage';
import LoginPage from '../pages/LoginPage';
import HomePage from '../pages/HomePage';
import { buildUser } from '../support/testData';
import { registrarUsuario } from '../support/testDataRegistry';

describe('ServeRest Frontend', () => {
  it('realiza cadastro positivo de usuario pela tela publica', () => {
    const { nome, email, password } = buildUser();

    CadastroPage.visit().preencherFormulario({ nome, email, password }).submeter();

    CadastroPage.mensagemSucesso().should('be.visible');
    cy.location('pathname').should('eq', '/cadastrarusuarios');
    CadastroPage.campoEmail().should('have.value', email);

    // O usuario nasceu pela interface, entao o id vem da API para permitir a limpeza.
    const consultaPorEmail = `${Cypress.env('apiUrl')}/usuarios?email=${encodeURIComponent(email)}`;

    cy.request('GET', consultaPorEmail).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.quantidade).to.eq(1);
      expect(response.body.usuarios[0].nome).to.eq(nome);
      registrarUsuario(response.body.usuarios[0]._id);
    });
  });

  it('exibe erro ao tentar autenticar com credenciais invalidas', () => {
    LoginPage.visit().login('usuario.inexistente@example.com', 'senha-invalida');

    LoginPage.mensagemErro().should('be.visible');
    cy.location('pathname').should('eq', '/login');
  });

  it('pesquisa produto dinamico e adiciona item na lista de compras', () => {
    // O produto e criado por um administrador via API, mas a navegacao usa um usuario
    // comum: administradores caem em /admin/home, que nao tem busca nem lista de compras.
    cy.provisionarProduto().then(({ product }) => {
      cy.createUser().then((cliente) => {
        cy.loginFrontend(cliente.email, cliente.password);

        HomePage.logoutVisivel();
        HomePage.pesquisar(product.nome).adicionarNaListaDeCompras(product.nome);

        cy.location('pathname').should('eq', '/minhaListaDeProdutos');
        cy.get('[data-testid="shopping-cart-product-name"]').should('contain', product.nome);
        cy.contains('button', 'Adicionar no carrinho').should('be.visible');
      });
    });
  });
});
