# Rotas de Clientes — Perfil

**Prefixo:** `/api/v1/clients/perfil`

Este documento descreve as rotas disponibilizadas para consulta e atualização dos dados do perfil dos usuários na plataforma Tropa Livresca.

## Endpoints

| Método HTTP | Rota      | Controller                         | Middleware                             | Descrição                                                    |
| ----------- | --------- | ---------------------------------- | -------------------------------------- | ------------------------------------------------------------ |
| PATCH       | `/imagem` | `PerfilController.AtualizarImagem` | `checkAuth`, `upload.single("imagem")` | Atualiza a imagem do perfil.                                 |
| DELETE      | `/imagem` | `PerfilController.RemoverImagem`   | `checkAuth`                            | Remove a imagem do perfil.                                   |
| GET         | `/`       | `PerfilController.GetPerfil`       | `checkAuth`                            | Consulta os dados do perfil do usuário autenticado.          |
| PUT         | `/`       | `PerfilController.UpdatePerfil`    | `checkAuth`, `upload.any()`            | Atualiza os dados do perfil, permitindo o envio de arquivos. |

## Middlewares

| Middleware                | Descrição                                                                             |
| ------------------------- | ------------------------------------------------------------------------------------- |
| `checkAuth`               | Verifica a autenticação do usuário antes de permitir o acesso às operações do perfil. |
| `upload.single("imagem")` | Processa o envio de um único arquivo no campo `imagem`.                               |
| `upload.any()`            | Processa o envio de múltiplos arquivos, independentemente do nome dos campos.         |

## Observações

- Todas as rotas exigem autenticação por meio do middleware `checkAuth`.
- O método `GET` é utilizado para consultar os dados do perfil.
- O método `PUT` é utilizado para atualizar os dados do perfil.
- O método `PATCH` é utilizado para atualizar especificamente a imagem do perfil.
- O método `DELETE` é utilizado para remover a imagem do perfil.
- A rota `/imagem` utiliza o campo `imagem` para receber o arquivo enviado.
- A rota de atualização do perfil utiliza `upload.any()`, permitindo o processamento de arquivos enviados na requisição.
- O prefixo informado deve corresponder à configuração de registro do router na API.
