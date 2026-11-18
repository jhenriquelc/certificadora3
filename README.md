# Certificadora 3

Plataforma de divulgação de eventos e gestão de inscrições do projeto de extensão Meninas Digitais UTFPR-CP.

Stack: SvelteKit 2 + Svelte 5, TypeScript, Tailwind CSS v4 + Flowbite-Svelte, Drizzle ORM + PostgreSQL, Better Auth, Vitest e Storybook.

> **Como executar o projeto:** o [SETUP.md](SETUP.md) tem toda a explicação sobre como executar o projeto. Lá estão as ferramentas e versões usadas, os roteiros para criar o banco de dados, compilar e executar a aplicação, o roteiro de testes e as contas de acesso padrão.

## Desenvolvimento

Requisitos: Node 20.19+ (ou 22+), Docker e pnpm (`corepack enable pnpm`).

```sh
pnpm install
cp .env.example .env   # preencha BETTER_AUTH_SECRET (ex.: openssl rand -base64 32)
```

### Opção 1: banco no Docker, app local

```sh
docker compose up -d db   # Postgres em localhost:5434 (mude com DB_PORT)
pnpm run db:push          # cria as tabelas
pnpm run db:seed          # cria o primeiro admin (preencha ADMIN_EMAIL e ADMIN_PASSWORD no .env); rodar de novo reativa a conta e redefine a senha
pnpm run dev
```

### Opção 2: tudo no Docker

```sh
docker compose --profile app up --build
```

O app fica em http://localhost:5173 (mude com APP_PORT) com hot reload. O schema é aplicado automaticamente quando o container sobe.

### Alterações no banco de dados

Use `pnpm db:push` durante o desenvolvimento local quando quiser sincronizar diretamente o
PostgreSQL com `src/lib/server/db/schema.ts`. Esse comando não cria um histórico de migrações e
é adequado para bancos locais e descartáveis. Leia as operações exibidas antes de confirmar:
renomes ambíguos e remoções de tabelas ou colunas podem exigir uma escolha interativa e causar
perda de dados. Não use `db:push --force` sem revisar o impacto.

Use migrações versionadas quando a alteração precisar ser reproduzida de forma controlada em um
banco compartilhado, homologação ou produção:

```sh
pnpm db:generate   # gera os arquivos SQL a partir das mudanças em schema.ts
# revise os arquivos SQL gerados e inclua-os no controle de versão
pnpm db:migrate    # aplica no banco as migrações ainda pendentes
```

`db:migrate` apenas aplica migrações que já foram geradas; ele não compara automaticamente o
banco com `schema.ts`. Antes de aplicá-las fora do ambiente local, faça backup do banco, revise o
SQL e teste a migração em um ambiente equivalente. Não misture `db:push` e migrações versionadas
no mesmo ambiente compartilhado, pois alterações feitas por `push` não ficam registradas no
histórico de migrações.

## Navegação

- `/` mostra próximos eventos e eventos anteriores. Use `/arquivo` para buscar por nome ou por período.
- `/eventos/[slug]` mostra os detalhes do evento e leva ao formulário em `/eventos/[slug]/inscricao`.
- `/admin/login` dá acesso ao painel em `/admin`, onde membros do projeto publicam e administram eventos e consultam a lista de inscritos.
- `/admin/usuarios` é a área de cadastro, inativação e reativação de usuários. O acesso é exclusivo para administradores.

## Inscrições e imagens

O formulário de inscrição pede CPF e, para estudantes da UTFPR, RA. Inscrições antigas
mantêm o RA e podem não ter CPF. Após atualizar o código, sincronize o banco de
desenvolvimento com `pnpm db:push`. As imagens de eventos são opcionais e aceitam PNG
ou JPEG de até 400 KB.

Para habilitar a verificação humana na inscrição, configure `TURNSTILE_SITE_KEY` e
`TURNSTILE_SECRET` para o domínio do site. É possível testar localmente com as duas
chaves vazias. Em produção, o formulário de inscrição fica indisponível até que as
duas chaves sejam configuradas.

## Qualidade

```sh
pnpm lint       # Prettier + ESLint
pnpm format     # formata o código
pnpm check      # checagem de tipos (svelte-check)
pnpm test       # testes (Vitest: client, server e storybook)
pnpm storybook  # catálogo de componentes em http://localhost:6006
```

O CI (`.github/workflows/quality.yml`) roda `pnpm lint` e `pnpm check` em todo pull request.

## Build

Para gerar a versão de produção:

```sh
pnpm run build
```

Para pré-visualizar o build, use `pnpm run preview`.

> Para fazer deploy, pode ser preciso instalar um [adapter](https://svelte.dev/docs/kit/adapters) para o ambiente de destino.
