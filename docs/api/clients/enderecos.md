# Rotas de Clientes — Endereços

**Prefixo:** `/api/v1/clients/enderecos`

Este documento descreve as rotas disponibilizadas para consulta e gerenciamento dos endereços dos usuários na plataforma Tropa Livresca.

## Endpoints

| Método HTTP | Rota             | Controller                                    | Middleware  | Descrição                                                                      |
| ----------- | ---------------- | --------------------------------------------- | ----------- | ------------------------------------------------------------------------------ |
| GET         | `/`              | `EnderecoController.BuscarEnderecos`          | `checkAuth` | Retorna os endereços do usuário autenticado.                                   |
| GET         | `/principal`     | `EnderecoController.BuscarEnderecoPrincipal`  | `checkAuth` | Retorna o endereço principal do usuário.                                       |
| GET         | `/:id`           | `EnderecoController.BuscarEnderecoById`       | `checkAuth` | Busca um endereço específico pelo identificador.                               |
| POST        | `/`              | `EnderecoController.CriarEndereco`            | `checkAuth` | Cadastra um novo endereço.                                                     |
| PUT         | `/:id`           | `EnderecoController.AtualizarEnderecoById`    | `checkAuth` | Atualiza os dados de um endereço.                                              |
| DELETE      | `/:id/ativo`     | `EnderecoController.ExcluirEndereco`          | `checkAuth` | Executa a exclusão do endereço pelo identificador, utilizando a rota `/ativo`. |
| PATCH       | `/:id/principal` | `EnderecoController.DefinirEnderecoPrincipal` | `checkAuth` | Define um endereço como principal.                                             |

## Parâmetros

| Parâmetro | Tipo   | Descrição                  |
| --------- | ------ | -------------------------- |
| `id`      | String | Identificador do endereço. |

## Middlewares

| Middleware  | Descrição                                                                               |
| ----------- | --------------------------------------------------------------------------------------- |
| `checkAuth` | Verifica a autenticação do usuário antes de permitir o acesso às operações de endereço. |

## Observações

- Todas as rotas exigem autenticação por meio do middleware `checkAuth`.
- O método `GET` é utilizado para consultas.
- O método `POST` é utilizado para cadastrar endereços.
- O método `PUT` é utilizado para atualizar os dados de um endereço.
- O método `DELETE` é utilizado na rota `/ativo` para executar a operação de exclusão.
- O método `PATCH` é utilizado para definir o endereço principal.
- O prefixo informado deve corresponder à configuração de registro do router na API.
