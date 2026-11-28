# Rotas Administrativas — Usuários

Este documento descreve as rotas administrativas relacionadas à consulta e ao gerenciamento de usuários na aplicação Tropa Livresca.

**Prefixo:** `/api/v1/admin/usuarios`

| Método HTTP | Rota            | Controller            | Descrição                                                                   |
| :---------- | :-------------- | :-------------------- | :-------------------------------------------------------------------------- |
| GET         | `/`             | `buscarUsuarios`      | Consulta a lista de usuários cadastrados na plataforma.                     |
| GET         | `/:id`          | `BuscarUsuarioById`   | Consulta os dados de um usuário específico pelo seu ID.                     |
| PATCH       | `/:id/inativar` | `inativarFuncionario` | Inativa um funcionário identificado pelo ID informado.                      |
| PATCH       | `/:id/promover` | `promoverUsuario`     | Promove um usuário, alterando seu nível de acesso ou função administrativa. |

## Parâmetros de rota

| Parâmetro | Tipo   | Descrição                                                                                  |
| :-------- | :----- | :----------------------------------------------------------------------------------------- |
| `id`      | String | Identificador do usuário que será consultado ou terá seus dados administrativos alterados. |

## Observações

- As rotas pertencem ao módulo administrativo de usuários.
- As consultas utilizam o método HTTP `GET`.
- As operações de inativação e promoção utilizam o método HTTP `PATCH`.
- As alterações administrativas devem respeitar as permissões de acesso estabelecidas pelo backend.
