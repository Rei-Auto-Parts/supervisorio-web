# 002 — Novas telas e novo visual

As regras dos dados estão na spec de mesmo número da `supervisorio-api`.

| Tela | Pergunta que responde | Desenho principal |
|---|---|---|
| Visão geral (`/`) | Para onde vai a areia e o que mudou junto? | Caminho da areia e linha do tempo |
| Produção (`/producao`) | Em que horas cada máquina rende e quando fica sem moldar? | Mapa de calor por hora |
| Dosagem (`/dosagem`) | O misturador entrega o que a receita pede? | Régua de desvio, MT-1 ao lado do MT-2 |
| Consumo (`/consumo`) | Quanto de cada material se usa? | Colunas por material |
| Receitas (`/receitas`) | Como cada receita está ajustada e o que mudou? | Cartões e histórico de ajustes |
| Alarmes (`/alarmes`) | O que mais falha, onde e em que horário? | Ranking, áreas e mapa de calor |

- **RF-12** Clicar numa área ou num alarme filtra a tela; clicar de novo desliga. A escolha fica na URL.
- **RF-13** Filtro que a tela não mostra não recorta os números dela.
- **RF-14** Consumo por molde só aparece com **uma** moldadora e **todos** os misturadores; fora disso a média enganaria.
- **RF-15** O tempo sem molde é sempre apresentado como calculado, nunca como parada gravada pela máquina.
