# Teste Técnico - Senior QA Tester

Suíte de automação em Cypress para a aplicação [ServeRest](https://github.com/ServeRest/ServeRest).

- Frontend: https://front.serverest.dev/
- API: https://serverest.dev/

## Escopo

O projeto contém 6 cenários automatizados:

- 3 cenários E2E em [`cypress/e2e/frontend.cy.js`](cypress/e2e/frontend.cy.js)
- 3 cenários de API em [`cypress/e2e/api.cy.js`](cypress/e2e/api.cy.js)

Cada bloco cobre um fluxo distinto da aplicação, com casos positivos e negativos onde
fizer sentido (cadastro válido x login inválido, criação de usuário/produto x rejeição
de email duplicado e de produto excluído).

Os testes usam massa de dados dinâmica (`cypress/support/testData.js`) para usuários e
produtos temporários — nenhuma credencial fixa ou pessoal é usada, e cada teste limpa os
dados que criou (`cy.deleteUser` / `cy.deleteProduct`).

## Padrões de projeto adotados

- **Page Object Model** (`cypress/pages/`) encapsula os seletores e ações de cada tela do
  frontend (`CadastroPage`, `LoginPage`, `HomePage`), mantendo os specs focados no
  comportamento esperado.
- **Custom Commands** (`cypress/support/commands.js`) encapsulam chamadas de API
  reutilizáveis (criar/excluir usuário e produto, login via API) e a ação de login pelo
  frontend, delegando para os Page Objects.
- **Builders de massa de dados** (`cypress/support/testData.js`) geram usuários e
  produtos únicos por execução, evitando colisão de dados entre execuções.

## Pré-requisitos

- Node.js 18 ou superior
- npm

## Instalação

```bash
npm install
```

## Execução

Executar toda a suíte:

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

Rodar o lint:

```bash
npm run lint
```

## Integração contínua

O workflow [`.github/workflows/cypress.yml`](.github/workflows/cypress.yml) executa lint
e a suíte completa a cada push e pull request via GitHub Actions.

## Estrutura

```text
.github/workflows/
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
package.json
README.md
```

## Observações

- A pasta `node_modules` não deve ser enviada em um eventual `.zip` do repositório.
- Screenshots e vídeos gerados pelo Cypress são ignorados pelo Git.
- A suíte depende da disponibilidade dos ambientes públicos do ServeRest.
