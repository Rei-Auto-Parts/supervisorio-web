# language: pt
Funcionalidade: Dosagem e consumo

  Cenário: abrir o painel mostra o mês do último dado
    Dado que o último dado é de "2026-11-27"
    Quando abro o painel
    Então o período mostrado é "01/11/2026 a 30/11/2026"
    E o gráfico de moldes mostra o valor "1.035"

  Cenário: escolher outro mês
    Dado que o último dado é de "2026-11-27"
    Quando abro o painel
    E escolho o mês "05" de "2025"
    Então o período mostrado é "01/05/2025 a 31/05/2025"
