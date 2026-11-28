# Rotas de Clientes — Autores

**Prefixo:** `/api/v1/clients/autores`

Este documento descreve as rotas disponibilizadas para consulta de autores na plataforma Tropa Livresca.

## Endpoints

| Método HTTP | Rota   | Controller                     | Middleware | Descrição                                |
| ----------- | ------ | ------------------------------ | ---------- | ---------------------------------------- |
| GET         | `/`    | `AutorController.GetAutores`   | —          | Retorna a listagem de autores.           |
| GET         | `/:id` | `AutorController.GetAutorById` | —          | Retorna os dados de um autor específico. |

## Parâmetros

| Parâmetro | Tipo   | Descrição               |
| --------- | ------ | ----------------------- |
| `id`      | String | Identificador do autor. |

## Observações

- As rotas utilizam o método HTTP `GET`, destinado à consulta de dados.
- O endpoint `/:id` recebe o identificador do autor como parâmetro da URL.
- Não há middlewares declarados diretamente neste arquivo de rotas.
- O prefixo informado deve corresponder à configuração de registro do router na API.
