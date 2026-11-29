# Certificadora 3

[Vídeo: como instalar as ferramentas e executar o sistema](https://drive.google.com/file/d/1DVPWk5YvFT0p1zM4uQi6JFGfq2DSRFwt/view?usp=sharing)

O site da equipe Meninas Digitais UTFPR-CP divulga os eventos do projeto de extensão no campus Cornélio Procópio. Visitantes se inscrevem pelo site e a equipe acompanha a lista de inscritos no painel.

## Equipe

- João Henrique L. Corrêa [(@jhenriquelc)](https://github.com/jhenriquelc)
- Juliano [(@JulianoMXM)](https://github.com/JulianoMXM)
- Pedro Henrique Sauné
- José Augusto de Barros Ardenghi

## Funcionalidades

| Quem usa         | O que pode fazer                                                                                                                                                                  |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Visitante        | Ver próximos eventos e eventos anteriores na página inicial, pesquisar por nome ou período no arquivo, consultar detalhes e se inscrever sem criar conta.                         |
| Membro da equipe | Entrar em `/admin/login`, publicar, editar e cancelar eventos no painel `/admin`, controlar as vagas e a abertura das inscrições, consultar inscritos e baixar relatórios em CSV. |
| Administrador    | Usar todas as funções do painel e cadastrar, inativar e reativar contas da equipe em `/admin/usuarios`.                                                                           |

A inscrição pede nome completo, e-mail e CPF. Estudantes da UTFPR também informam o RA. O sistema valida os documentos e bloqueia novas inscrições quando as vagas acabam. O mesmo CPF ou RA só pode aparecer uma vez por evento. Se quiser incluir uma imagem no evento, use PNG ou JPEG de até 400 KB.

## Ferramentas e versões

O pnpm instala as bibliotecas nas versões registradas no [`pnpm-lock.yaml`](pnpm-lock.yaml).

### Código, compilação e execução

| Ferramenta                     | Versão                                            | Uso                                                                   | Documentação                                                       |
| ------------------------------ | ------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Node.js                        | 22.13+ na série 22, recomendada para este roteiro | Executar a aplicação e os scripts                                     | [Node.js](https://nodejs.org/)                                     |
| pnpm                           | 10.x, mesma série usada no CI                     | Instalar dependências e executar comandos do projeto                  | [Instalação do pnpm 10](https://pnpm.io/10.x/installation)         |
| Visual Studio Code             | 1.x, opcional                                     | Editar o código com as configurações do repositório                   | [VS Code](https://code.visualstudio.com/)                          |
| TypeScript                     | 6.0.3                                             | Linguagem do projeto                                                  | [TypeScript](https://www.typescriptlang.org/)                      |
| Svelte                         | 5.59.2                                            | Compilar os componentes da interface                                  | [Svelte](https://svelte.dev/docs/svelte/overview)                  |
| SvelteKit                      | 2.70.3                                            | Rotas, renderização e servidor da aplicação                           | [SvelteKit](https://svelte.dev/docs/kit/introduction)              |
| Vite                           | 8.3.4                                             | Servidor de desenvolvimento, compilação e prévia                      | [Vite](https://vite.dev/guide/)                                    |
| `@sveltejs/vite-plugin-svelte` | 7.3.2                                             | Integrar o compilador Svelte ao Vite                                  | [Plugin do Svelte](https://github.com/sveltejs/vite-plugin-svelte) |
| `@sveltejs/adapter-auto`       | 7.0.1                                             | Adaptar a saída da compilação a plataformas de hospedagem compatíveis | [Adapter Auto](https://svelte.dev/docs/kit/adapter-auto)           |

### Criação e hospedagem do banco de dados

| Ferramenta                      | Versão                                                                | Uso                                                                   | Documentação                                                               |
| ------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Docker Engine ou Docker Desktop | Docker Engine 29.9.2 usado na verificação                             | Hospedar o PostgreSQL localmente em um container                      | [Instalação do Docker](https://docs.docker.com/get-docker/)                |
| Docker Compose                  | 2.27.0 usado na verificação, com suporte a `docker compose up --wait` | Subir o serviço `db` e manter o volume de dados                       | [Docker Compose](https://docs.docker.com/reference/cli/docker/compose/up/) |
| PostgreSQL                      | 18, imagem `postgres:18`                                              | Banco de dados relacional                                             | [Imagem oficial do PostgreSQL](https://hub.docker.com/_/postgres)          |
| Drizzle Kit                     | 0.31.11                                                               | Criar e sincronizar tabelas, gerar migrações e abrir o Drizzle Studio | [Drizzle Kit](https://orm.drizzle.team/docs/kit-overview)                  |
| Drizzle ORM                     | 0.45.4                                                                | Definir o esquema e consultar o banco a partir do TypeScript          | [Drizzle ORM](https://orm.drizzle.team/)                                   |
| Postgres.js (`postgres`)        | 3.4.9                                                                 | Conectar a aplicação e o script de cadastro inicial ao PostgreSQL     | [Postgres.js](https://github.com/porsager/postgres)                        |

### Bibliotecas e ferramentas complementares

| Biblioteca ou ferramenta              | Versão  | Uso                                                | Documentação                                                                                 |
| ------------------------------------- | ------- | -------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Better Auth                           | 1.7.6   | Autenticação por e-mail e senha, sessões e cookies | [Better Auth](https://www.better-auth.com/docs/introduction)                                 |
| Tailwind CSS e `@tailwindcss/vite`    | 4.3.3   | Gerar os estilos da aplicação durante a compilação | [Tailwind CSS](https://tailwindcss.com/docs/installation/using-vite)                         |
| `@tailwindcss/forms`                  | 0.5.11  | Estilos de formulários                             | [Tailwind Forms](https://github.com/tailwindlabs/tailwindcss-forms)                          |
| `@tailwindcss/typography`             | 0.5.20  | Estilos tipográficos                               | [Tailwind Typography](https://github.com/tailwindlabs/tailwindcss-typography)                |
| Flowbite                              | 4.0.2   | Plugin de interface para Tailwind CSS              | [Flowbite](https://flowbite.com/)                                                            |
| Flowbite Svelte                       | 1.33.1  | Componentes de interface                           | [Flowbite Svelte](https://flowbite-svelte.com/)                                              |
| Flowbite Svelte Blocks                | 2.1.0   | Blocos de layout                                   | [Flowbite Svelte Blocks](https://flowbite-svelte.com/blocks)                                 |
| Flowbite Svelte Icons                 | 2.3.0   | Ícones da interface                                | [Flowbite Svelte Icons](https://flowbite-svelte.com/icons/quickstart)                        |
| Cloudflare Turnstile                  | API v0  | Verificação humana no formulário de inscrição      | [Turnstile](https://developers.cloudflare.com/turnstile/)                                    |
| Vitest e `@vitest/browser-playwright` | 4.1.11  | Testes automatizados no Node.js e no navegador     | [Vitest](https://vitest.dev/)                                                                |
| Playwright                            | 1.63.0  | Executar os testes no Chromium                     | [Playwright](https://playwright.dev/)                                                        |
| Storybook                             | 10.6.0  | Visualizar e testar componentes isoladamente       | [Storybook](https://storybook.js.org/)                                                       |
| ESLint                                | 10.11.0 | Analisar o código                                  | [ESLint](https://eslint.org/)                                                                |
| Prettier                              | 3.9.9   | Formatar o código e a documentação                 | [Prettier](https://prettier.io/)                                                             |
| `svelte-check`                        | 4.7.8   | Verificar tipos e diagnósticos do Svelte           | [svelte-check](https://github.com/sveltejs/language-tools/tree/master/packages/svelte-check) |

## Instalação e execução

### 1. Instalar as ferramentas

**Node.js.** Na página de download, selecione a série 22 LTS, a partir da versão 22.13. [Download do Node.js](https://nodejs.org/en/download)

- Windows. Execute o instalador `.msi` e mantenha o Corepack selecionado.
- macOS. Execute o instalador `.pkg`.
- Linux. Selecione um método de instalação na página de download e siga os comandos exibidos.

Abra um novo terminal e confira a versão com `node --version`.

**pnpm.** Use o Corepack para instalar o pnpm 10. No Windows, rode estes comandos no Prompt de Comando.

```sh
corepack enable pnpm
corepack install --global pnpm@10
pnpm --version
```

A saída de `pnpm --version` deve começar com `10.`. Se o Windows negar permissão para `corepack enable pnpm`, repita esse comando em um Prompt de Comando aberto como administrador. Se a sua instalação do Node.js veio sem Corepack, use um dos outros métodos da documentação do pnpm 10. [Instalação do pnpm 10](https://pnpm.io/10.x/installation)

**Docker e Docker Compose.** O Docker Desktop já inclui o Compose. Baixe a versão para seu sistema. [Guia de instalação do Docker Desktop](https://docs.docker.com/get-docker/desktop/)

- Windows. Execute o instalador e siga os passos para configurar o WSL 2 no guia.
- macOS. Abra o `.dmg` e arraste o Docker para Aplicativos.
- Linux. Selecione sua distribuição no guia e instale o pacote indicado.

Abra o Docker Desktop e espere o servidor iniciar. Se você preferir usar o Docker Engine no Linux, instale o Engine e o plugin do Compose conforme as instruções da sua distribuição e inicie o serviço do Docker. [Docker Engine](https://docs.docker.com/engine/install/) · [Plugin do Docker Compose](https://docs.docker.com/compose/install/linux/)

Rode os dois comandos abaixo. `docker version` deve mostrar as versões do cliente e do servidor. `docker compose version` mostra a versão do Compose.

```sh
docker version
docker compose version
```

**Visual Studio Code (opcional).** Baixe o instalador para seu sistema e execute-o. [Download do VS Code](https://code.visualstudio.com/download)

### 2. Baixar o código e preparar a configuração

1. Abra a branch `main` no navegador e clique em **Code → Download ZIP**, ou use o link direto. [Abrir no GitHub](https://github.com/jhenriquelc/certificadora3/tree/main) · [Baixar ZIP](https://github.com/jhenriquelc/certificadora3/archive/refs/heads/main.zip)
2. Extraia o ZIP e abra um terminal na pasta `certificadora3-main`, onde estão `package.json` e `compose.yaml`.
3. Instale as dependências. Na primeira configuração, rode também o segundo comando para criar o `.env`.

```sh
pnpm install --frozen-lockfile
node -e "require('node:fs').copyFileSync('.env.example', '.env')"
```

Edite o `.env` com os valores abaixo.

- Preencha `BETTER_AUTH_SECRET` com a chave gerada por `node -p "require('node:crypto').randomBytes(32).toString('base64')"`.
- Preencha `ADMIN_NAME`, `ADMIN_EMAIL` e `ADMIN_PASSWORD` com os dados da conta inicial. A senha precisa ter pelo menos 8 caracteres. Consulte os [exemplos de acesso local](#contas-de-acesso-inicial).
- Mantenha `DATABASE_URL` e `ORIGIN` do [`.env.example`](.env.example) para usar o banco em `localhost:5434` e a aplicação em `http://localhost:5173`. Se trocar a porta do PostgreSQL, ajuste `DB_PORT` e a porta na `DATABASE_URL`.
- Para testar inscrições com `pnpm dev`, deixe `TURNSTILE_SITE_KEY` e `TURNSTILE_SECRET` vazias. Na prévia da compilação e em produção, o formulário exige as duas chaves configuradas para o domínio usado. [Documentação do Turnstile](https://developers.cloudflare.com/turnstile/)

### 3. Criar e iniciar o banco de dados

Com o Docker em execução, rode os comandos na pasta que contém `compose.yaml`.

1. Rode `docker compose up -d --wait db`. O Compose espera o PostgreSQL ficar pronto. O serviço `db` cria o banco `local` e guarda os dados no volume `pgdata`. [Configuração do Compose](compose.yaml)
2. Rode `pnpm db:push` em um terminal interativo. Revise o SQL que o Drizzle mostra e confirme a execução para criar as tabelas de eventos, inscrições e autenticação. [Esquema do banco](src/lib/server/db/schema.ts)
3. Execute `pnpm db:seed` para criar a conta administradora com os dados do `.env`. Se já houver uma conta com o e-mail configurado, o script a reativa, define seu papel como administrador e atualiza a senha.

Para inspecionar o banco, use `pnpm db:studio`. Para pausá-lo mantendo os dados, use `docker compose stop db`.

### 4. Compilar e executar a aplicação

Para seguir o roteiro de testes manuais, inicie o servidor de desenvolvimento e abra <http://localhost:5173>.

```sh
pnpm dev
```

Para conferir a versão compilada, deixe o banco rodando e ajuste `ORIGIN` no `.env` para `http://localhost:4173`. Em seguida, gere a compilação e abra a prévia.

```sh
pnpm build
pnpm preview
```

Abra <http://localhost:4173>. Ao voltar para `pnpm dev`, restaure `ORIGIN=http://localhost:5173`. Para publicar a aplicação, confira a compatibilidade do adaptador com a plataforma de destino. [Adaptadores do SvelteKit](https://svelte.dev/docs/kit/adapters)

#### Alternativa com aplicação e banco no Docker

Com o código salvo e o `.env` preparado, rode `docker compose --profile app up --build`. O container aplica o esquema ao iniciar e executa o servidor de desenvolvimento com recarregamento automático. Quando o servidor estiver no ar, rode `docker compose exec app pnpm db:seed` em outro terminal. Abra <http://localhost:5173> ou a porta configurada em `APP_PORT`.

#### Alterações no esquema do banco

Use `pnpm db:push` para sincronizar diretamente o banco de desenvolvimento com o esquema. Revise as operações propostas, pois mudanças como remoções de colunas podem causar perda de dados.

Em ambientes compartilhados, use migrações versionadas. Gere o SQL com `pnpm db:generate`, revise e versione os arquivos gerados. Antes de aplicar com `pnpm db:migrate`, faça backup e teste as migrações em um ambiente equivalente. O `db:migrate` aplica somente as migrações já geradas. Use o histórico de migrações para todas as alterações de esquema no mesmo ambiente compartilhado.

## Contas de acesso inicial

Entre em <http://localhost:5173/admin/login>. Para testar, use os exemplos da tabela. Informe os dados do administrador no `.env` e cadastre o membro pelo painel.

| Perfil           | E-mail                               | Senha                               | Como obter o acesso                                                          |
| ---------------- | ------------------------------------ | ----------------------------------- | ---------------------------------------------------------------------------- |
| Administrador    | `admin@example.test` (`ADMIN_EMAIL`) | `AdminTeste123!` (`ADMIN_PASSWORD`) | Execute `pnpm db:seed` depois de definir os valores no `.env`.               |
| Membro da equipe | `membro@example.test`                | `MembroTeste123!`                   | Entre como administrador e cadastre o membro em `/admin/usuarios/adicionar`. |
| Visitante        | —                                    | —                                   | Abra a página pública de um evento e preencha o formulário de inscrição.     |

A conexão local com o PostgreSQL usa o usuário e a senha de desenvolvimento definidos no [`compose.yaml`](compose.yaml) e já preenchidos em `DATABASE_URL` no [`.env.example`](.env.example).

## Roteiro de testes

### Testes manuais no navegador

Entre primeiro como administrador para cadastrar um membro. O membro publica o evento, o visitante se inscreve e o relatório mostra as inscrições. Use perfis de navegador separados para manter as sessões do administrador e do membro abertas. Abra uma janela privativa para testar como visitante e preencha o formulário com dados de teste.

1. **Acesso ao painel.** Sem sessão, abra `/admin` e confirme o redirecionamento para `/admin/login`. Tente uma senha errada e confira a mensagem de erro. Entre com a conta inicial criada pelo `db:seed` e confirme que o painel abre.
2. **Cadastro e permissões.** Abra **Gerenciar usuários**, cadastre um membro em **Adicionar usuário** e procure a conta pelo e-mail. Entre como membro em outro perfil do navegador. Confirme que o painel abre e que `/admin/usuarios` retorna acesso negado.
3. **Publicação.** Como membro, clique em **Adicionar evento**. Informe nome, local, data e horário futuros. Defina 2 vagas, marque **Inscrições abertas** e salve. Na janela privativa, procure o evento na página inicial (`/`) e teste os filtros por nome ou período em `/arquivo`. Abra os detalhes e confira os dados. Reduza a janela para cerca de 375 px e verifique se o menu abre pelo botão e se o conteúdo cabe na tela.
4. **Inscrição.** Abra o formulário como visitante. Informe nome, e-mail e um CPF inválido e confirme que o formulário recusa a inscrição. Corrija o CPF com um valor de teste válido. Marque que estuda na UTFPR, confira se o formulário exige o RA e preencha um RA numérico. Envie e confira a confirmação. Antes de preencher a segunda vaga, tente outra inscrição com o mesmo CPF ou RA. O sistema deve recusar a inscrição repetida.
5. **Vagas e relatório.** Faça uma segunda inscrição com CPF diferente. Teste a opção de visitante que não estuda na UTFPR, para a qual o formulário dispensa RA. Confira que o evento passa a exibir **Vagas esgotadas**. No painel, abra o evento e clique em **Baixar relatório CSV**. Confira os dois registros na lista e as colunas Nome, E-mail, CPF e RA no arquivo.
6. **Edição, encerramento e cancelamento.** Atualize os dados do evento no painel, aumente o limite de vagas e desmarque **Inscrições abertas**. Confira a alteração na página pública e o encerramento das inscrições. Depois, use **Cancelar evento** e confirme que o evento saiu das listas públicas e que o painel ainda mostra os inscritos.
7. **Inativação e reativação.** Com a sessão de membro aberta em outra janela, inative a conta em **Gerenciar usuários**. Recarregue o painel na sessão do membro e confirme que ele perdeu o acesso e que um novo login é recusado. Reative a conta pelo administrador e confirme que o membro volta a entrar. Use **Sair** para encerrar as sessões.

### Testes automatizados e qualidade

```sh
pnpm exec playwright install chromium
pnpm test
pnpm lint
pnpm check
```

O `pnpm test` executa três projetos do Vitest.

- `server` roda no Node.js e cobre CPF, datas, disponibilidade de inscrições, validação de formulários e Turnstile.
- `client` roda no Chromium e verifica componentes, incluindo os campos preenchidos da tela de login.
- `storybook` também roda no Chromium e testa a renderização das stories.

Para explorar os componentes, rode `pnpm storybook` e abra <http://localhost:6006>. Para formatar os arquivos, use `pnpm format`. O workflow [Quality](.github/workflows/quality.yml) roda lint e checagem de tipos em todo pull request.
