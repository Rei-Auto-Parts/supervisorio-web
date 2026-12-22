# supervisorio-web

Painel interno da fundição para acompanhar a areia e a moldagem, com os dados do supervisório.
Stack: React, Vite, TypeScript, TanStack Query, Tailwind CSS, shadcn/ui e Recharts; em produção,
nginx. Só conversa com a [supervisorio-api](https://github.com/Rei-Auto-Parts/supervisorio-api),
sempre pelo caminho relativo `/api`.

As regras estão em [`specs/001-dosagem-e-consumo/spec.md`](specs/001-dosagem-e-consumo/spec.md) e
os princípios do projeto em [`.specify/project.md`](.specify/project.md).

## Desenvolvimento

Tudo roda em Docker, pelo `Makefile` em `app/`.

```bash
cd app
make infra      # builda a imagem e sobe o serviço dev e o WireMock (testes)
make install    # instala as dependências
make run        # http://localhost:5174
make validate   # fmt, lint, test, cover (mínimo 90%), it e bdd
make build      # gera o bundle de produção
make down       # derruba os containers
```

Antes do `make run`, suba a API no repositório `supervisorio-api`
(`make infra && make install && make init && make seed && make run`), que publica a porta 8001.
Para outro endereço, defina `API_PROXY_TARGET`.

Mudou a API? Com ela no ar, `make api-types` regenera `app/adapters/clients/api-schema.d.ts`.

## Implantação no Easypanel

1. **Serviço**: App com este repositório, branch `main`, caminho de build `/app`, build por
   `Dockerfile`, porta interna `80`.
2. **Variável**: `API_URL` com o endereço interno da API, sem barra no fim. No Easypanel o nome
   interno costuma ser `projeto_servico`, por exemplo `http://supervisorio_api:8000`.
3. Trocar a variável não exige novo build; basta reiniciar o serviço.

O painel não tem login: não publique o domínio na internet.
