# Rotas de Clientes — Avaliações

**Prefixo:** `/api/v1/clients/avaliacoes`

Este documento descreve as rotas disponibilizadas para consulta e gerenciamento de avaliações de livros na plataforma Tropa Livresca.

## Endpoints

| Método HTTP | Rota         | Controller                              | Middleware  | Descrição                                    |
| ----------- | ------------ | --------------------------------------- | ----------- | -------------------------------------------- |
| GET         | `/livro/:id` | `AvaliacaoController.buscarResumoLivro` | —           | Retorna o resumo das avaliações de um livro. |
| GET         | `/:id`       | `AvaliacaoController.buscarAvaliacao`   | `checkAuth` | Consulta uma avaliação específica.           |
| POST        | `/:id`       | `AvaliacaoController.salvarAvaliacao`   | `checkAuth` | Registra ou salva uma avaliação.             |

## Parâmetros

| Parâmetro | Tipo   | Descrição                                                              |
| --------- | ------ | ---------------------------------------------------------------------- |
| `id`      | String | Identificador do livro ou da avaliação, conforme o endpoint utilizado. |

## Middlewares

| Middleware  | Descrição                                                                                    |
| ----------- | -------------------------------------------------------------------------------------------- |
| `checkAuth` | Verifica a autenticação do usuário antes de permitir a consulta ou o envio de uma avaliação. |

## Observações

- O endpoint `/livro/:id` permite consultar o resumo das avaliações de um livro sem middleware declarado diretamente nesta rota.
- Os endpoints `/:id` exigem autenticação por meio do middleware `checkAuth`.
- O método `GET` é utilizado para consultas, enquanto o método `POST` é utilizado para salvar avaliações.
- Não há middlewares de upload declarados neste arquivo.
- O prefixo informado deve corresponder à configuração de registro do router na API.
