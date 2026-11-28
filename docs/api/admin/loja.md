# Rotas Administrativas — Loja

Este documento descreve as rotas administrativas relacionadas ao gerenciamento de vendas, entregas e relatórios financeiros da loja na aplicação Tropa Livresca.

**Prefixo:** `/api/v1/admin/loja`

| Método HTTP | Rota                    | Controller                       | Descrição                                                                   |
| :---------- | :---------------------- | :------------------------------- | :-------------------------------------------------------------------------- |
| GET         | `/`                     | `consultarVendas`                | Consulta as vendas registradas na plataforma.                               |
| GET         | `/estatisticas`         | `obterEstatisticasVendas`        | Obtém estatísticas relacionadas às vendas.                                  |
| GET         | `/:id`                  | `consultarVenda`                 | Consulta os dados de uma venda específica pelo seu ID.                      |
| PATCH       | `/autorizacao/:id`      | `autorizarEntrega`               | Autoriza a entrega de uma venda específica.                                 |
| POST        | `/entregue/:id`         | `alterarStatusEntrega`           | Altera o status de entrega de uma venda.                                    |
| GET         | `/usuario/:id`          | `buscarHistoricoVendasUsuario`   | Consulta o histórico de vendas de um usuário específico.                    |
| GET         | `/livro/:id`            | `buscarNumeroVendasLivro`        | Consulta a quantidade de vendas de um livro específico.                     |
| GET         | `/relatorio/:usuarioid` | `buscarRelatorioFinanceiroAutor` | Consulta o relatório financeiro de um autor identificado pelo ID informado. |

## Parâmetros de rota

| Parâmetro   | Tipo   | Descrição                                                                  |
| :---------- | :----- | :------------------------------------------------------------------------- |
| `id`        | String | Identificador da venda, do usuário ou do livro, conforme a rota utilizada. |
| `usuarioid` | String | Identificador do usuário autor para consulta do relatório financeiro.      |

## Observações

- As rotas pertencem ao módulo administrativo da loja.
- As operações de consulta utilizam o método HTTP `GET`.
- As alterações relacionadas à autorização e ao status de entrega utilizam `PATCH` e `POST`, respectivamente.
- Os identificadores devem corresponder aos registros esperados por cada operação.
