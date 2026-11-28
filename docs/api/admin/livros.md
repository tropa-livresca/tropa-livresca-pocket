# Rotas Administrativas — Livros

Este documento descreve as rotas administrativas relacionadas ao gerenciamento de livros na aplicação Tropa Livresca.

**Prefixo:** `/api/v1/admin/livros`

| Método HTTP | Rota         | Controller            | Descrição                                                             |
| :---------- | :----------- | :-------------------- | :-------------------------------------------------------------------- |
| GET         | `/`          | `BuscarLivros`        | Consulta a lista de livros cadastrados na plataforma.                 |
| GET         | `/user/:id`  | `BuscarLivroByUserId` | Busca os livros associados ao usuário identificado pelo ID informado. |
| GET         | `/:id`       | `BuscarLivroById`     | Consulta os dados de um livro específico pelo seu ID.                 |
| PATCH       | `/:id/ativo` | `AlterarAtivoLivro`   | Altera o estado de ativação de um livro específico.                   |

## Parâmetros de rota

| Parâmetro | Tipo   | Descrição                                                        |
| :-------- | :----- | :--------------------------------------------------------------- |
| `id`      | String | Identificador do livro ou do usuário, conforme a rota utilizada. |

## Observações

- As rotas são disponibilizadas pelo módulo administrativo de livros.
- Os métodos HTTP indicam o tipo de operação realizada pela API.
- O identificador `:id` deve corresponder ao registro esperado pela rota.
- A alteração de ativação é realizada por meio do método `PATCH`.
