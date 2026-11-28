# Rotas de Clientes — Movimentações Financeiras

**Prefixo:** `/api/v1/clients/movimentacoes`

Este documento descreve as rotas disponibilizadas para gerenciamento dos dados bancários, consulta de movimentações financeiras e solicitação de saques dos autores na plataforma Tropa Livresca.

## Endpoints

| Método HTTP | Rota               | Controller                                              | Middleware  | Descrição                                                   |
| ----------- | ------------------ | ------------------------------------------------------- | ----------- | ----------------------------------------------------------- |
| POST        | `/`                | `MovimentacoesController.criarConta`                    | `checkAuth` | Cadastra os dados de uma conta bancária.                    |
| PUT         | `/`                | `MovimentacoesController.alterarDadosConta`             | `checkAuth` | Atualiza os dados da conta bancária.                        |
| GET         | `/`                | `MovimentacoesController.buscarDadosMovimentacoesAutor` | `checkAuth` | Consulta as movimentações financeiras do autor autenticado. |
| GET         | `/dados-bancarios` | `MovimentacoesController.buscarDadosBancarios`          | `checkAuth` | Consulta os dados bancários do usuário autenticado.         |
| PATCH       | `/`                | `MovimentacoesController.solicitarSaque`                | `checkAuth` | Registra uma solicitação de saque.                          |

## Middlewares

| Middleware  | Descrição                                                                               |
| ----------- | --------------------------------------------------------------------------------------- |
| `checkAuth` | Verifica a autenticação do usuário antes de permitir o acesso às operações financeiras. |

## Observações

- Todas as rotas exigem autenticação por meio do middleware `checkAuth`.
- O método `POST` é utilizado para cadastrar os dados da conta bancária.
- O método `PUT` é utilizado para atualizar os dados bancários existentes.
- O método `GET` é utilizado para consultar movimentações financeiras e dados bancários.
- O método `PATCH` é utilizado para solicitar um saque.
- Não há parâmetros de rota declarados neste arquivo.
- O prefixo informado deve corresponder à configuração de registro do router na API.
