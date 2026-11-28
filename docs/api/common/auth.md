# Rotas de Autenticação — Administrador e Cliente

Este documento descreve as rotas de autenticação, gerenciamento de sessão e alteração de senhas da aplicação Tropa Livresca.

**Prefixo:** `/api/v1/auth`

## Autenticação administrativa

| Método HTTP | Rota                  | Controller           | Middleware                       | Descrição                                               |
| :---------- | :-------------------- | :------------------- | :------------------------------- | :------------------------------------------------------ |
| POST        | `/signin-adm`         | `signinAdm`          | —                                | Realiza a autenticação de um administrador.             |
| POST        | `/signout-adm`        | `signoutAdm`         | —                                | Encerra a sessão administrativa.                        |
| PATCH       | `/senhaadm`           | `alterarSenhaAdm`    | `verificarAutenticacaoAdm`       | Altera a senha administrativa.                          |
| GET         | `/session-adm`        | `getSessionAdm`      | `verificarAutenticacaoAdm`       | Consulta os dados da sessão administrativa.             |
| GET         | `/session-adm-master` | `getSessionAdm`      | `verificarAutenticacaoAdmMaster` | Consulta os dados da sessão de um administrador master. |
| PATCH       | `/senhaantiga`        | `alterarSenhaAntiga` | `verificarAutenticacaoAdm`       | Altera a senha administrativa anterior.                 |

## Autenticação de clientes

| Método HTTP | Rota                         | Controller               | Middleware  | Descrição                                                   |
| :---------- | :--------------------------- | :----------------------- | :---------- | :---------------------------------------------------------- |
| POST        | `/signup`                    | `signup`                 | —           | Realiza o cadastro de um novo usuário.                      |
| POST        | `/signin`                    | `signin`                 | —           | Realiza a autenticação de um usuário.                       |
| POST        | `/signout`                   | `signout`                | —           | Encerra a sessão do usuário.                                |
| POST        | `/refresh`                   | `refreshSession`         | —           | Atualiza a sessão de autenticação.                          |
| POST        | `/session`                   | `setSession`             | —           | Configura a sessão de autenticação.                         |
| POST        | `/redefinir-senha`           | `redefinirSenha`         | —           | Processa a redefinição de senha.                            |
| POST        | `/esquecer-senha`            | `esqueciSenha`           | —           | Inicia o processo de recuperação de senha.                  |
| GET         | `/callback-redefinir-senha/` | `callbackRedefinirSenha` | —           | Processa o callback do fluxo de redefinição de senha.       |
| PATCH       | `/senha`                     | `atualizarSenhaAntiga`   | `checkAuth` | Atualiza a senha do usuário autenticado.                    |
| GET         | `/session`                   | `getSession`             | `checkAuth` | Consulta os dados da sessão do usuário autenticado.         |
| GET         | `/perfil`                    | `getSession`             | `checkAuth` | Consulta os dados do perfil por meio da sessão autenticada. |

## Middlewares de autenticação

| Middleware                       | Descrição                                                                    |
| :------------------------------- | :--------------------------------------------------------------------------- |
| `checkAuth`                      | Verifica a autenticação do usuário antes de permitir o acesso à rota.        |
| `verificarAutenticacaoAdm`       | Verifica a autenticação administrativa.                                      |
| `verificarAutenticacaoAdmMaster` | Verifica a autenticação e as permissões específicas de administrador master. |

## Observações

- As rotas pertencem ao módulo de autenticação da API.
- As rotas sem middleware declarado individualmente podem estar sujeitas a outras proteções configuradas na aplicação.
- As operações de cadastro, login, encerramento de sessão e recuperação de senha utilizam `POST`.
- As alterações de senha utilizam `PATCH`.
- As consultas de sessão utilizam `GET`.
- A rota `/session-adm-master` possui verificação específica para administradores master.
- A rota `/callback-redefinir-senha/` está documentada com a barra final conforme sua declaração no arquivo de rotas.
