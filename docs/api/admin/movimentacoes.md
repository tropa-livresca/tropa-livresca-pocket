# Rotas Administrativas — Movimentações Financeiras

Este documento descreve as rotas administrativas relacionadas à consulta das movimentações financeiras da editora e dos autores, além da autorização de depósitos na aplicação Tropa Livresca.

**Prefixo:** `/api/v1/admin/movimentacoes`

| Método HTTP | Rota          | Controller                        | Descrição                                                                                 |
| :---------- | :------------ | :-------------------------------- | :---------------------------------------------------------------------------------------- |
| GET         | `/`           | `buscarDadosMovimentacoesEditora` | Consulta os dados das movimentações financeiras da editora.                               |
| GET         | `/:usuarioid` | `buscarDadosMovimentacoesAutor`   | Consulta os dados das movimentações financeiras de um autor específico.                   |
| PATCH       | `/:vendaid`   | `autorizarDepositoContaAutor`     | Autoriza o depósito relacionado à venda identificada pelo ID informado na conta do autor. |

## Parâmetros de rota

| Parâmetro   | Tipo   | Descrição                                                                         |
| :---------- | :----- | :-------------------------------------------------------------------------------- |
| `usuarioid` | String | Identificador do usuário autor cujas movimentações financeiras serão consultadas. |
| `vendaid`   | String | Identificador da venda relacionada ao depósito que será autorizado.               |

## Observações

- As rotas pertencem ao módulo administrativo de movimentações financeiras.
- As consultas utilizam o método HTTP `GET`.
- A autorização de depósito utiliza o método HTTP `PATCH`.
- As operações devem respeitar as permissões administrativas estabelecidas pelo backend.
