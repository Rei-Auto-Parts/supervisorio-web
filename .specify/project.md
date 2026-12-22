# supervisorio-web

> Identidade e princípios **deste** projeto. Este arquivo **é versionado** — é o que o time
> compartilha. Os princípios da organização ficam em `.specify/memory/constitution.md`, que o
> `/bu:constitution` gera a cada clone e o `.gitignore` mantém fora do git.

## Identidade

- **Projeto**: supervisorio-web
- **Tipo**: frontend
- **Stack**: React, Vite, TypeScript, React Router, TanStack Query, Tailwind CSS, shadcn/ui, Recharts, nginx
- **Domínio**: painel interno para acompanhar e entender a areia e a moldagem da fundição. Não é monitor de produção em tempo real nem relatório com conclusões prontas.
- **Cobertura mínima acordada**: 90%

## Contexto

- Só conversa com a `supervisorio-api`, sempre pelo caminho relativo `/api`.
- Deploy: VPS Linux interna com Easypanel, a partir do `Dockerfile` de `app/`; nginx serve o bundle e faz proxy de `/api`.
- Os tipos da API são gerados do OpenAPI (`make api-types`).

## Princípios específicos deste projeto

> Cada princípio declara o que **proíbe**.

### Princípio 1 — Valor de gráfico sempre visível

Todo ponto ou coluna tem o valor escrito. **Proíbe**: informação que só aparece ao passar o mouse. Sem espaço, o rótulo vira ou o gráfico rola para o lado.

### Princípio 2 — Título neutro

O dado muda todo dia. **Proíbe**: conclusão escrita em título ou texto fixo.

### Princípio 3 — Nada fixo que muda com o tempo

Anos, datas, moldadoras e misturadores vêm da API. **Proíbe**: ano ou período fixo no código.

### Princípio 4 — Filtro mora na URL

**Proíbe**: guardar filtro só na memória da tela. F5, voltar e link enviado abrem o mesmo recorte.

### Princípio 5 — Interface em português, por chave

Todo texto mora em `infra/tools/i18n.tool.ts`. **Proíbe**: texto solto em componente.

### Princípio 6 — Datas sem conversão de fuso

As datas da API são locais e tratadas como texto. **Proíbe**: converter fuso.

### Princípio 7 — Endereço da API em tempo de execução

Lido pelo nginx em `API_URL`. **Proíbe**: embutir endereço no bundle.

### Princípio 8 — Rede só por client

**Proíbe**: `fetch` fora de `adapters/clients/` e editar à mão `api-schema.d.ts`.

### Princípio 9 — Sem autenticação e sem segredos

Só a rede da empresa acessa. **Proíbe**: login até que uma spec o peça, e qualquer segredo no repositório.
