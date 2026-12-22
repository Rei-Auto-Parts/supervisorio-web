# 001 — Dosagem e consumo

As regras dos dados estão na spec de mesmo número da `supervisorio-api`.

## Telas

- **Dosagem e consumo** (`/`): indicadores com variação sobre o período anterior; moldes, areia e areia por molde ao longo do tempo; dosagem contra a receita por componente; desvio ao longo do tempo por misturador.
- **Bateladas** (`/bateladas`): lista paginada, real e receita lado a lado.
- **Saúde do sistema** (`/saude`): API, banco e última sincronização de cada tabela.

## Filtros

- **RF-1** Ver por mês (mês e ano), ano ou período livre, com setas para andar e atalhos de 7 dias, 30 dias e 12 meses.
- **RF-2** Os anos vão do primeiro dado até o ano atual.
- **RF-3** Sem escolha, abre no mês do último dado.
- **RF-4** Mês e ano em andamento vão até hoje.
- **RF-5** Moldadora, misturador e agrupamento (automático, dia, semana, mês, ano).
- **RF-6** Os filtros ficam na URL e acompanham a troca de tela.

## Exibição

- **RF-7** Todo valor de gráfico aparece sem passar o mouse.
- **RF-8** Areia por molde só aparece com todos os misturadores, porque os moldes usam areia dos dois.
- **RF-9** Sem base justa de comparação, a variação não aparece.
- **RF-10** "Dados até" e "Sincronizado em" ficam no topo: separam fábrica parada de falha na cópia dos dados.
- **RF-11** Os dados se atualizam sozinhos a cada 5 minutos.
