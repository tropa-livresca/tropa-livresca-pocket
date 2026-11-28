# Arquitetura

Esta arquitetura representa a organização da plataforma Tropa Livresca, utilizando React no frontend, Node.js com Express no backend e PocketBase como solução de autenticação, persistência de dados e armazenamento de arquivos.

## Visão do sistema

A comunicação entre as camadas ocorre por meio do backend Express, que intermedeia as requisições do frontend e acessa os recursos disponibilizados pelo PocketBase.

```mermaid
flowchart LR
    U[Pessoa usuária] --> F[Frontend React]
    F -->|Requisições HTTP| API[Backend Express]
    API -->|API REST| PB[PocketBase]

    PB --> AUTH[Autenticação e sessões]
    PB --> DB[(SQLite)]
    PB --> RULES[Regras de acesso das collections]
    PB --> STORAGE[Armazenamento de arquivos]

    API --> MAIL[Serviço de e-mail]
```

## Componentes

- **Frontend React:** responsável pela interface e interação com as pessoas usuárias, organizado em áreas administrativas e de clientes.
- **Backend Express:** responsável pela intermediação das requisições, execução das regras de negócio, validações, envio de e-mails e integração com os serviços da aplicação.
- **PocketBase:** plataforma responsável pela API REST, autenticação, gerenciamento de sessões, recursos em tempo real, regras de acesso e armazenamento de arquivos.
- **Collections:** estruturas utilizadas pelo PocketBase para organizar e persistir os dados da aplicação, equivalentes conceitualmente às tabelas de um banco de dados relacional.
- **SQLite:** banco de dados utilizado internamente pelo PocketBase para persistência das informações.
- **Hooks:** mecanismos executados em resposta a eventos do PocketBase, permitindo implementar comportamentos adicionais durante operações do servidor.
- **Migrações:** arquivos utilizados para registrar e versionar alterações na estrutura das collections e demais configurações do PocketBase.
- **Armazenamento de arquivos:** recurso utilizado para armazenar arquivos enviados à plataforma, como manuscritos, capas e imagens de perfil.
- **Serviço de e-mail:** integração utilizada pelo backend para enviar mensagens relacionadas às funcionalidades da plataforma.
