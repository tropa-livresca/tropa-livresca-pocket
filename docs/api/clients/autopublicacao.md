# Rotas de Cliente — Autopublicação

Este documento descreve as rotas de autopublicação relacionadas ao cadastro, consulta, atualização e exclusão de livros, incluindo o acompanhamento de revisões na aplicação Tropa Livresca.

**Prefixo:** `/api/v1/clients/autopublicacao`

## Rotas

| Método HTTP | Rota           | Controller             | Middleware                 | Descrição                                                                          |
| :---------- | :------------- | :--------------------- | :------------------------- | :--------------------------------------------------------------------------------- |
| GET         | `/`            | `buscarComFiltros`     | `checkAuth`                | Consulta livros utilizando filtros de pesquisa.                                    |
| GET         | `/:id`         | `buscarLivroById`      | `checkAuth`                | Consulta os dados de um livro específico pelo seu ID.                              |
| GET         | `/revisao/:id` | `buscarRevisaoById`    | `checkAuth`                | Consulta os dados de uma revisão específica pelo ID informado.                     |
| POST        | `/`            | `criarLivro`           | `checkAuth`, `uploadLivro` | Cadastra um novo livro, permitindo o envio dos arquivos relacionados à publicação. |
| PATCH       | `/estado/:id`  | `atualizarEstado`      | `checkAuth`                | Atualiza o estado de um livro específico.                                          |
| PATCH       | `/:id`         | `atualizarLivro`       | `checkAuth`, `uploadLivro` | Atualiza os dados de um livro, permitindo o envio de arquivos.                     |
| DELETE      | `/:id`         | `deletarLivroRascunho` | `checkAuth`                | Exclui um livro que esteja em estado de rascunho.                                  |

## Parâmetros de rota

| Parâmetro | Tipo   | Descrição                                                        |
| :-------- | :----- | :--------------------------------------------------------------- |
| `id`      | String | Identificador do livro ou da revisão, conforme a rota utilizada. |

## Middlewares

| Middleware    | Descrição                                                                                        |
| :------------ | :----------------------------------------------------------------------------------------------- |
| `checkAuth`   | Verifica a autenticação do usuário antes de permitir o acesso à rota.                            |
| `uploadLivro` | Responsável pelo processamento dos arquivos enviados durante a criação ou atualização de livros. |

## Upload de arquivos

As rotas de criação e atualização utilizam o middleware `uploadLivro`, responsável pelo recebimento e processamento dos arquivos relacionados à publicação.

- `POST /`: permite o envio de arquivos durante o cadastro de um livro.
- `PATCH /:id`: permite o envio de arquivos durante a atualização de um livro.

## Observações

- Todas as rotas possuem o middleware `checkAuth`.
- As consultas utilizam o método HTTP `GET`.
- O cadastro utiliza `POST`.
- As atualizações utilizam `PATCH`.
- A exclusão utiliza `DELETE`.
- A exclusão é destinada a livros em estado de rascunho, conforme indicado pelo controller `deletarLivroRascunho`.
