# Rotas Administrativas — Revisão

Este documento descreve as rotas administrativas relacionadas ao processo de revisão de manuscritos, acompanhamento das revisões e gerenciamento dos estados de publicação dos livros na aplicação Tropa Livresca.

**Prefixo:** `/api/v1/admin/revisao`

| Método HTTP | Rota                         | Controller               | Descrição                                                                                          |
| :---------- | :--------------------------- | :----------------------- | :------------------------------------------------------------------------------------------------- |
| GET         | `/`                          | `BuscarRevisoes`         | Consulta as revisões cadastradas na plataforma.                                                    |
| GET         | `/livro`                     | `BuscarLivroRevisao`     | Consulta livros relacionados ao processo de revisão.                                               |
| GET         | `/livro/:id`                 | `BuscarRevisaoByLivroId` | Consulta a revisão associada a um livro específico.                                                |
| GET         | `/:id`                       | `BuscarRevisaoById`      | Consulta uma revisão específica pelo seu ID.                                                       |
| GET         | `/user/:id`                  | `BuscarRevisaoByUserId`  | Consulta as revisões associadas a um usuário específico.                                           |
| GET         | `/verificarRevisor/:livroId` | `VerificarRevisor`       | Verifica o revisor associado ao livro informado. Exige autenticação administrativa por middleware. |
| POST        | `/`                          | `CriarRevisao`           | Cria um registro de revisão, permitindo o envio do manuscrito revisto.                             |
| PUT         | `/:id`                       | `AtualizarRevisao`       | Atualiza os dados de uma revisão, permitindo o envio de um manuscrito revisto.                     |
| PATCH       | `/:id/completado`            | `CompletarRevisao`       | Altera o estado de conclusão de uma revisão.                                                       |
| PATCH       | `/estado-publicado`          | `PublicarLivro`          | Altera o estado de publicação do livro.                                                            |
| PATCH       | `/estado-recall`             | `SolicitarRecallLivro`   | Solicita a alteração do estado do livro para recall.                                               |
| PATCH       | `/estado-negado`             | `NegarPublicacaoLivro`   | Altera o estado do livro para publicação negada.                                                   |

## Parâmetros de rota

| Parâmetro | Tipo   | Descrição                                                                    |
| :-------- | :----- | :--------------------------------------------------------------------------- |
| `id`      | String | Identificador da revisão, do livro ou do usuário, conforme a rota utilizada. |
| `livroId` | String | Identificador do livro utilizado na verificação do revisor.                  |

## Upload de arquivos

As rotas de criação e atualização de revisões utilizam o middleware `upload.single("manuscritoRevisto")`, responsável pelo recebimento de um único arquivo no campo `manuscritoRevisto`.

- `POST /`: recebe o manuscrito revisto durante a criação da revisão.
- `PUT /:id`: permite substituir ou enviar o manuscrito revisto durante a atualização.

## Autenticação e autorização

A rota `GET /verificarRevisor/:livroId` utiliza o middleware `verificarAutenticacaoAdm`, que realiza a verificação de autenticação administrativa antes de executar o controller.

As demais rotas não apresentam esse middleware individualmente neste arquivo. A proteção adicional, caso exista, deve ser verificada na configuração das rotas principais e nos middlewares globais.

## Observações

- As rotas pertencem ao módulo administrativo de revisão.
- As consultas utilizam o método HTTP `GET`.
- A criação utiliza `POST`, a atualização utiliza `PUT` e as alterações de estado utilizam `PATCH`.
- As operações de publicação, recall e negação estão relacionadas ao fluxo de análise e aprovação dos livros.
