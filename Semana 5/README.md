# Semana 5 — Semáforo GRAFCET

Material de estudo para revisão e validação pelo estudante. Os resultados esperados abaixo não representam testes já executados.

Modelar três estados com uma luz ativa por vez. E0 inicial (quadrado duplo) ativa vermelho por 8 s; E1 ativa verde por 10 s; E2 ativa amarelo por 3 s; retorno a E0. Ciclo teórico de 21 s, apenas didático, não dimensionamento viário real.

| Etapa | Ação | Transição |
|---|---|---|
| E0 inicial | Vermelho | Após 8 s |
| E1 | Verde | Após 10 s |
| E2 | Amarelo | Após 3 s |

Testar por percurso manual: inicialização, 7,9 e 8 s em E0; 9,9 e 10 s em E1; 2,9 e 3 s em E2; reinício e hipótese de falha. Anotar marcação ativa e resultado observado. Definir estado seguro e justificar.

Pendências: revisão dos cenários e validação final pelo estudante. Atividades de porta e esteira não incluídas por não integrarem o exercício explicitamente marcado obrigatório.

Fonte: [material oficial do Prof. Calvetti](https://drive.google.com/file/d/1D6k-N5wZDGC1FtJXwEs0PAnkyTyrHSpD/view).

## Arquivos
[grafcet.drawio](grafcet.drawio) · [grafcet.png](grafcet.png) · [casos de teste](casos_teste.csv) · [notas](NOTAS.md). [Validação lógica complementar](../validacao_local/resultados.csv).
