# Teste Tecnico - Senior QA Tester

Suite de automacao em Cypress para a aplicacao ServeRest.

- Frontend: https://front.serverest.dev/
- API: https://serverest.dev/

## Escopo

O projeto contem 6 cenarios automatizados:

- 3 cenarios E2E em `cypress/e2e/frontend.cy.js`
- 3 cenarios de API em `cypress/e2e/api.cy.js`

Os cenarios cobrem fluxos distintos da aplicacao, com casos positivos e negativos quando
aplicavel:

- Cadastro publico de usuario pelo frontend
- Login invalido pelo frontend
- Pesquisa de produto dinamico e adicao na lista de compras
- Criacao e consulta de usuario via API
- Rejeicao de email duplicado via API
- Criacao, consulta e remocao de produto via API

## Massa de dados e limpeza

Os testes usam builders em `cypress/support/testData.js` para gerar usuarios e produtos
unicos a cada execucao.

Os IDs criados durante os testes sao armazenados em listas temporarias e limpos em
`afterEach`. Assim, mesmo quando uma assercao falha no meio do fluxo, a suite ainda tenta
remover os dados criados.

O E2E de produto nao depende de produto fixo do ambiente: ele cria um administrador via API,
cria um produto dinamico, pesquisa esse produto no frontend e remove a massa ao final.

## Padroes adotados

- Page Object Model em `cypress/pages/`
- Custom Commands em `cypress/support/commands.js`
- Builders de massa em `cypress/support/testData.js`
- ESLint para padronizacao estatica
- Prettier para formatacao consistente

## Integracao continua

O workflow `.github/workflows/cypress.yml` executa `npm ci`, `npm run lint` e `npm test`
em pushes, pull requests e execucoes manuais pelo GitHub Actions.

## Pre-requisitos

- Node.js 18 ou superior
- npm

## Instalacao

```bash
npm install
```

## Execucao

Executar toda a suite:

```bash
npm test
```

Executar somente E2E:

```bash
npm run test:e2e
```

Executar somente API:

```bash
npm run test:api
```

Abrir o Cypress em modo interativo:

```bash
npm run cy:open
```

Rodar lint:

```bash
npm run lint
```

Validar formatacao:

```bash
npm run format:check
```

Formatar arquivos:

```bash
npm run format
```

## Integracao continua

O workflow `.github/workflows/cypress.yml` roda no GitHub Actions a cada push e pull
request, executando lint, verificacao de formatacao e a suite completa.

## Estrutura

```text
.github/
  workflows/
    cypress.yml
cypress/
  e2e/
    api.cy.js
    frontend.cy.js
  pages/
    CadastroPage.js
    HomePage.js
    LoginPage.js
  support/
    commands.js
    e2e.js
    testData.js
cypress.config.js
.eslintrc.json
.prettierrc
.prettierignore
package.json
package-lock.json
README.md
```

## Observacoes

- A pasta `node_modules` nao deve ser enviada em um arquivo `.zip`.
- Screenshots, videos, downloads, cache local do Cypress e zips sao ignorados pelo Git.
- A suite depende da disponibilidade dos ambientes publicos `front.serverest.dev` e
  `serverest.dev`; os timeouts foram configurados para reduzir falhas por oscilacao externa.
- Nenhuma credencial pessoal ou informacao sensivel foi incluida.
