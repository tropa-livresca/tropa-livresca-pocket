# Rotas de Clientes — Loja

**Prefixo:** `/api/v1/clients/loja`

Este documento descreve as rotas disponibilizadas para consulta de livros, realização de vendas, gerenciamento de pedidos e acesso à biblioteca pessoal na plataforma Tropa Livresca.

## Endpoints

| Método HTTP | Rota                                   | Controller                                    | Middleware  | Descrição                                                               |
| ----------- | -------------------------------------- | --------------------------------------------- | ----------- | ----------------------------------------------------------------------- |
| PATCH       | `/venda/:id/forma-pagamento`           | `LojaController.atualizarFormaPagamento`      | `checkAuth` | Atualiza a forma de pagamento de uma venda.                             |
| GET         | `/`                                    | `LojaController.buscarLivros`                 | —           | Retorna a listagem de livros disponíveis na loja.                       |
| GET         | `/frete`                               | `LojaController.calcularFretePrazo`           | `checkAuth` | Calcula o valor do frete e o prazo de entrega.                          |
| GET         | `/historico-vendas`                    | `LojaController.buscarHistoricoVendasUsuario` | `checkAuth` | Consulta o histórico de vendas do usuário autenticado.                  |
| GET         | `/numero-vendas/:id`                   | `LojaController.buscarNumeroVendasLivro`      | —           | Consulta o número de vendas de um livro.                                |
| GET         | `/venda/:id`                           | `LojaController.consultarVenda`               | `checkAuth` | Consulta os dados de uma venda específica.                              |
| GET         | `/bibliotecapessoal`                   | `LojaController.buscarBibliotecaPessoal`      | `checkAuth` | Consulta os livros da biblioteca pessoal do usuário.                    |
| GET         | `/bibliotecapessoal/:livroId/download` | `LojaController.baixarLivroDigital`           | `checkAuth` | Realiza o acesso ao download de um livro digital da biblioteca pessoal. |
| PATCH       | `/venda/:id/cancelada`                 | `LojaController.cancelarPedido`               | `checkAuth` | Solicita o cancelamento de um pedido.                                   |
| GET         | `/livro-digital/:livroId/verificar`    | `LojaController.verificarPedidoLivroDigital`  | `checkAuth` | Verifica o pedido relacionado a um livro digital.                       |
| POST        | `/:vendaId/reenviar-email`             | `LojaController.reenviarEmailLivrosDigitais`  | `checkAuth` | Solicita o reenvio do e-mail relacionado aos livros digitais da venda.  |
| GET         | `/:id`                                 | `LojaController.buscarLivroById`              | —           | Consulta os dados de um livro específico.                               |
| PATCH       | `/status/:id`                          | `LojaController.mudarStatusPagamento`         | `checkAuth` | Altera o status de pagamento de uma venda.                              |
| POST        | `/venda`                               | `LojaController.realizarVenda`                | `checkAuth` | Realiza o registro de uma venda.                                        |

## Parâmetros

| Parâmetro | Tipo   | Descrição                                                          |
| --------- | ------ | ------------------------------------------------------------------ |
| `id`      | String | Identificador do livro ou da venda, conforme o endpoint utilizado. |
| `livroId` | String | Identificador do livro digital.                                    |
| `vendaId` | String | Identificador da venda.                                            |

## Middlewares

| Middleware  | Descrição                                                                              |
| ----------- | -------------------------------------------------------------------------------------- |
| `checkAuth` | Verifica a autenticação do usuário antes de permitir o acesso às operações protegidas. |

## Observações

- As rotas que possuem `checkAuth` exigem autenticação do usuário.
- As rotas sem middleware declarado diretamente não apresentam verificação de autenticação neste arquivo.
- O método `GET` é utilizado para consultas, enquanto `POST`, `PATCH` são utilizados para operações de criação e atualização.
- As operações de biblioteca pessoal e download de livros digitais exigem autenticação.
- A rota `/venda/:id/forma-pagamento` permite atualizar a forma de pagamento de uma venda.
- A rota `/venda/:id/cancelada` utiliza o método `PATCH` para solicitar o cancelamento do pedido.
- O prefixo informado deve corresponder à configuração de registro do router na API.
