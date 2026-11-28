# Rotas de Clientes — Livros

**Prefixo:** `/api/v1/clients/livros`

Este documento descreve as rotas disponibilizadas para consulta de livros na plataforma Tropa Livresca.

## Endpoints

| Método HTTP | Rota   | Controller                         | Middleware | Descrição                                                   |
| ----------- | ------ | ---------------------------------- | ---------- | ----------------------------------------------------------- |
| GET         | `/`    | `LivrosController.buscarLivros`    | —          | Retorna a listagem de livros disponíveis para consulta.     |
| GET         | `/:id` | `LivrosController.buscarLivroById` | —          | Retorna os dados de um livro específico pelo identificador. |

## Parâmetros

| Parâmetro | Tipo   | Descrição               |
| --------- | ------ | ----------------------- |
| `id`      | String | Identificador do livro. |

## Observações

- Ambas as rotas utilizam o método HTTP `GET`, destinado à consulta de dados.
- Não há middlewares declarados diretamente neste arquivo de rotas.
- O prefixo informado deve corresponder à configuração de registro do router na API.
