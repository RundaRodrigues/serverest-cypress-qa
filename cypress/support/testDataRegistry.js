// Registro central da massa criada durante um teste.
//
// Os custom commands registram automaticamente o que criam e um unico afterEach global
// (em support/e2e.js) remove tudo ao final de cada teste. Assim a limpeza acontece mesmo
// quando uma assercao falha no meio do fluxo, sem repetir hooks em cada spec.
//
// O estado NAO pode morar em uma variavel de modulo: o Cypress compila o support file e
// cada spec em bundles separados, entao um modulo importado pelos dois vira duas copias
// independentes, e o que o spec registrasse ficaria invisivel para o afterEach do support.
// O objeto Cypress e a mesma instancia em todos os bundles, por isso o store vive nele.
const CHAVE_STORE = '__massaCriadaServeRest';

const store = () => {
  if (!Cypress[CHAVE_STORE]) {
    Cypress[CHAVE_STORE] = { usuarios: [], produtos: [] };
  }

  return Cypress[CHAVE_STORE];
};

export const registrarUsuario = (usuarioId) => {
  if (usuarioId) {
    store().usuarios.push(usuarioId);
  }
};

export const registrarProduto = (token, produtoId) => {
  if (produtoId) {
    store().produtos.push({ token, produtoId });
  }
};

export const limparMassaCriada = () => {
  // splice(0) esvazia e devolve uma copia de forma sincrona, antes de as requisicoes serem
  // enfileiradas. Sem isso, o teste seguinte poderia tentar remover itens ja removidos.
  const { usuarios, produtos } = store();
  const produtosParaRemover = produtos.splice(0);
  const usuariosParaRemover = usuarios.splice(0);

  // Produtos primeiro: um usuario administrador pode ser dono de produtos.
  cy.wrap(produtosParaRemover, { log: false }).each(({ token, produtoId }) => {
    cy.deleteProduct(token, produtoId);
  });

  cy.wrap(usuariosParaRemover, { log: false }).each((usuarioId) => {
    cy.deleteUser(usuarioId);
  });
};
