# Teste Técnico — Senior QA Tester

Suíte de automação em Cypress para a aplicação [ServeRest](https://github.com/ServeRest/ServeRest).

- Frontend: https://front.serverest.dev/
- API: https://serverest.dev/

## Escopo

O projeto contém 6 cenários automatizados:

- 3 cenários E2E em [`cypress/e2e/frontend.cy.js`](cypress/e2e/frontend.cy.js)
- 3 cenários de API em [`cypress/e2e/api.cy.js`](cypress/e2e/api.cy.js)

Os cenários cobrem fluxos distintos da aplicação, com casos positivos e negativos:

| Cenário                                         | Tipo | Caso                |
| ----------------------------------------------- | ---- | ------------------- |
| Cadastro público de usuário pelo frontend       | E2E  | Positivo            |
| Login com credenciais inválidas                 | E2E  | Negativo            |
| Pesquisa de produto e adição à lista de compras | E2E  | Positivo            |
| Criação e consulta de usuário                   | API  | Positivo            |
| Cadastro com e-mail já utilizado                | API  | Negativo            |
| Administrador cria, consulta e remove produto   | API  | Positivo + negativo |

O último cenário de API combina os dois casos: valida a exclusão bem-sucedida e, em
seguida, que o produto removido deixa de ser encontrado (`400` / `Produto não encontrado`).

## Configuração de ambiente

As URLs e a senha usada pela massa de dados ficam em variáveis de ambiente, carregadas de
um arquivo `.env` que **não é versionado**. Use o [`.env.example`](.env.example) como base:

```bash
cp .env.example .env
```

| Variável        | Padrão                        | Descrição                        |
| --------------- | ----------------------------- | -------------------------------- |
| `FRONTEND_URL`  | `https://front.serverest.dev` | URL do frontend sob teste        |
| `API_URL`       | `https://serverest.dev`       | URL base da API sob teste        |
| `USER_PASSWORD` | `Senha@123`                   | Senha da massa gerada nos testes |

Todas as variáveis têm valor padrão em [`cypress.config.js`](cypress.config.js), então a
suíte roda logo após o clone e também no CI, onde não existe `.env`.

Nenhuma credencial real é usada: os usuários são criados e removidos pela própria suíte, e
`USER_PASSWORD` existe para que a senha da massa não fique fixa no código.

## Massa de dados e limpeza

Os builders em [`cypress/support/testData.js`](cypress/support/testData.js) geram usuários e
produtos únicos por execução, evitando colisão entre execuções e dependência de dados fixos.

A limpeza é centralizada em
[`cypress/support/testDataRegistry.js`](cypress/support/testDataRegistry.js): os custom
commands registram automaticamente o que criam e um único `afterEach` global remove tudo ao
final de cada teste. Como a remoção não está no corpo do teste, ela acontece mesmo quando
uma asserção falha no meio do fluxo — o ambiente compartilhado não acumula lixo.

O cenário E2E de produto não depende de nenhum produto pré-existente: um administrador cria
o produto via API e um usuário comum faz a navegação no frontend (administradores caem em
`/admin/home`, que não tem busca nem lista de compras).

## Padrões adotados

- **Page Object Model** em [`cypress/pages/`](cypress/pages) — encapsula seletores e ações
  de cada tela, mantendo os specs focados no comportamento esperado.
- **Custom Commands** em [`cypress/support/commands.js`](cypress/support/commands.js) —
  encapsulam as chamadas de API reaproveitadas e o login pelo frontend.
- **Builders de massa de dados** — geram dados únicos e permitem sobrescrever campos.
- **ESLint** e **Prettier** para padronização estática e formatação consistente.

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

Executar somente os cenários E2E:

```bash
npm run test:e2e
```

Executar somente os cenários de API:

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

Validar a formatação:

```bash
npm run format:check
```

Formatar os arquivos:

```bash
npm run format
```

## Integração contínua

O workflow [`.github/workflows/cypress.yml`](.github/workflows/cypress.yml) roda no GitHub
Actions a cada push, pull request e execução manual, executando `npm ci`, `npm run lint`,
`npm run format:check` e `npm test`.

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
    testDataRegistry.js
cypress.config.js
.env.example
.eslintrc.json
.eslintignore
.prettierrc
.prettierignore
package.json
package-lock.json
README.md
```

## Observações

- A pasta `node_modules` não é versionada nem deve ir em um eventual `.zip`.
- O arquivo `.env` é ignorado pelo Git; apenas o `.env.example` é versionado.
- Screenshots, vídeos, downloads e o cache local do Cypress também são ignorados.
- A suíte depende da disponibilidade dos ambientes públicos `front.serverest.dev` e
  `serverest.dev`. Os timeouts e uma retentativa em `runMode` estão configurados em
  [`cypress.config.js`](cypress.config.js) para reduzir falhas por oscilação externa.
- Nenhuma credencial pessoal ou informação sensível foi incluída no repositório.
