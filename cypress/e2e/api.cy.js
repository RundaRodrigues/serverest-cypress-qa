import { buildUser, buildProduct } from '../support/testData';
import { registrarUsuario, registrarProduto } from '../support/testDataRegistry';

describe('ServeRest API', () => {
  const apiUrl = Cypress.env('apiUrl');

  it('cria e consulta um usuario comum com sucesso', () => {
    const user = buildUser();

    // A criacao e o objeto do teste, por isso a requisicao fica explicita no spec em vez
    // de usar o custom command: a resposta do POST precisa ser verificada.
    cy.request('POST', `${apiUrl}/usuarios`, user).then((createResponse) => {
      expect(createResponse.status).to.eq(201);
      expect(createResponse.body.message).to.eq('Cadastro realizado com sucesso');
      expect(createResponse.body._id).to.be.a('string').and.not.be.empty;
      registrarUsuario(createResponse.body._id);

      cy.request('GET', `${apiUrl}/usuarios/${createResponse.body._id}`).then((getResponse) => {
        expect(getResponse.status).to.eq(200);
        expect(getResponse.body).to.include({
          nome: user.nome,
          email: user.email,
          password: user.password,
          administrador: user.administrador
        });
      });
    });
  });

  it('rejeita cadastro de usuario com email ja utilizado', () => {
    cy.createUser().then((user) => {
      cy.request({
        method: 'POST',
        url: `${apiUrl}/usuarios`,
        body: {
          nome: 'Usuario duplicado',
          email: user.email,
          password: 'OutraSenha@123',
          administrador: 'false'
        },
        failOnStatusCode: false
      }).then((duplicateResponse) => {
        expect(duplicateResponse.status).to.eq(400);
        expect(duplicateResponse.body.message).to.eq('Este email já está sendo usado');
      });
    });
  });

  it('permite que um administrador crie, consulte e remova um produto', () => {
    cy.createUser({ administrador: 'true' }).then((admin) => {
      cy.loginApi(admin.email, admin.password).then((token) => {
        const product = buildProduct();

        cy.request({
          method: 'POST',
          url: `${apiUrl}/produtos`,
          headers: { Authorization: token },
          body: product
        }).then((createProductResponse) => {
          expect(createProductResponse.status).to.eq(201);
          expect(createProductResponse.body.message).to.eq('Cadastro realizado com sucesso');
          expect(createProductResponse.body._id).to.be.a('string').and.not.be.empty;

          // Registrado mesmo sendo removido adiante: se a exclusao sob teste falhar, a
          // limpeza global ainda tira o produto do ambiente compartilhado.
          registrarProduto(token, createProductResponse.body._id);

          cy.request('GET', `${apiUrl}/produtos/${createProductResponse.body._id}`).then(
            (getProductResponse) => {
              expect(getProductResponse.status).to.eq(200);
              expect(getProductResponse.body).to.deep.include(product);
            }
          );

          cy.deleteProduct(token, createProductResponse.body._id).then((deleteResponse) => {
            expect(deleteResponse.status).to.eq(200);
            expect(deleteResponse.body.message).to.eq('Registro excluído com sucesso');

            cy.request({
              method: 'GET',
              url: `${apiUrl}/produtos/${createProductResponse.body._id}`,
              failOnStatusCode: false
            }).then((getDeletedResponse) => {
              expect(getDeletedResponse.status).to.eq(400);
              expect(getDeletedResponse.body.message).to.eq('Produto não encontrado');
            });
          });
        });
      });
    });
  });
});
