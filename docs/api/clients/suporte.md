# Rotas de Clientes — Suporte

**Prefixo:** `/api/v1/clients/suporte`

Este documento descreve as rotas disponibilizadas para envio de mensagens ao suporte da plataforma Tropa Livresca.

## Endpoints

| Método HTTP | Rota           | Controller                      | Middleware | Descrição                                               |
| ----------- | -------------- | ------------------------------- | ---------- | ------------------------------------------------------- |
| POST        | `/enviarEmail` | `SuporteController.enviarEmail` | —          | Envia uma mensagem por e-mail ao suporte da plataforma. |

## Observações

- A rota utiliza o método HTTP `POST` para enviar uma mensagem ao suporte.
- Não há middleware de autenticação declarado diretamente neste arquivo.
- O prefixo informado deve corresponder à configuração de registro do router na API.
