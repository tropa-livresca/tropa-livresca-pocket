# Arquitetura do Sistema

Este documento descreve a estrutura atual da aplicação Tropa Livresca, suas tecnologias e o fluxo de comunicação entre o frontend, o backend e os serviços de infraestrutura.

## Tecnologias

- **Frontend:** React 19, Vite 8 e React Router 7.
- **Backend:** Node.js 20 e Express 5, organizados em workspaces npm.
- **Persistência, autenticação e armazenamento:** PocketBase, com banco de dados SQLite, gerenciamento de usuários, autenticação e arquivos.
- **E-mail:** Nodemailer, responsável pela integração com servidores SMTP.
- **Empacotamento do backend:** esbuild, Node.js Single Executable Applications (SEA) e postject.
- **Execução portátil:** executáveis para Windows, com inicialização coordenada por arquivo BAT.

## Visão do Sistema

```mermaid
flowchart LR
    U[Pessoa usuária] --> F[Frontend React]
    F --> AF[apiFetch]
    AF -->|HTTP e cookies| API[API Express]
    API --> R[Rotas e middlewares]
    R --> C[Controllers]
    C --> S[Services]
    S --> M[Models e SDK PocketBase]
    M --> PB[PocketBase]
    PB --> DB[(SQLite)]
    PB --> ST[Armazenamento de arquivos]
    S --> E[Nodemailer]
    E --> SMTP[Servidor SMTP]
```

Os módulos funcionais do backend seguem uma arquitetura em camadas, quando aplicável: as rotas conectam os endpoints aos middlewares e controllers; os controllers tratam o ciclo HTTP; os services coordenam as regras de negócio; e os models concentram as operações de acesso aos dados.

A infraestrutura compartilhada fica em `backend/src/api/common`.

## Backend

O ponto de entrada `backend/src/api.js` configura o servidor Express, incluindo CORS com credenciais, parsers JSON e URL-encoded, leitura de cookies, tratamento global de erros e disponibilização dos arquivos compilados do frontend no modo de produção.

A API organiza os grupos de rotas versionados:

| Prefixo           | Responsabilidade                                                                      |
| :---------------- | :------------------------------------------------------------------------------------ |
| `/api/v1/clients` | Funcionalidades da área de clientes, como livros, perfil, endereços e loja.           |
| `/api/v1/admin`   | Funcionalidades administrativas, incluindo livros, revisão, usuários e gerenciamento. |
| `/api/v1/auth`    | Autenticação e gerenciamento de sessão.                                               |

Os diretórios `backend/src/api/admin` e `backend/src/api/clients` agrupam os módulos de rotas por funcionalidade. Cada módulo pode conter arquivos `.route.js`, `.controller.js` e `.service.js`.

Os recursos compartilhados ficam em `backend/src/api/common`, organizados em diretórios como `auth`, `config`, `middlewares`, `models` e `utils`.

A comunicação com o PocketBase é realizada pelo SDK JavaScript, centralizado na infraestrutura compartilhada do backend. Os models e helpers responsáveis pela integração abstraem operações de consulta, autenticação e manipulação de arquivos.

O PocketBase disponibiliza os recursos de persistência, gerencia as collections, aplica as regras de acesso configuradas e oferece mecanismos de autenticação e armazenamento de arquivos. Os dados são persistidos em SQLite, enquanto os arquivos enviados são armazenados pelo próprio PocketBase.

## Execução e Empacotamento

O backend pode ser distribuído como um executável para Windows, gerado a partir do código JavaScript compilado
