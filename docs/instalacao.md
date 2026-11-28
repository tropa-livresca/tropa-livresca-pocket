# Instalação

Este documento descreve os procedimentos para instalação e configuração local do PocketBase no projeto Tropa Livresca, incluindo as dependências, variáveis de ambiente, migrações e inicialização da aplicação.

## Pré-requisitos

Antes de iniciar a instalação, verifique se o ambiente possui:

- Windows com PowerShell.
- Node.js 20 ou superior.
- npm.
- Executável do PocketBase na pasta `pocketbase`.
- Arquivo de configuração `backend/.env`.

## Instalação das dependências

Na raiz do projeto, execute:

```powershell
npm install
```

Esse comando instala as dependências definidas no projeto e nos seus workspaces, incluindo as necessárias para o frontend e o backend.

## Configuração do PocketBase

O executável do PocketBase deve estar localizado na seguinte estrutura:

```text
pocketbase/
└── pocketbase.exe
```

Os dados da aplicação são armazenados no diretório:

```text
pocketbase/
└── pb_data/
```

Esse diretório contém o banco de dados SQLite e os arquivos armazenados pelo PocketBase.

Não exclua nem substitua `pb_data` durante a instalação ou atualização caso precise preservar os dados existentes.

## Variáveis de ambiente

As configurações do backend ficam centralizadas no arquivo:

```text
backend/.env
```

A conexão com o PocketBase é configurada pela variável:

```env
POCKETBASE_URL=http://127.0.0.1:8090
```

O backend carrega as variáveis desse arquivo durante sua inicialização, conforme a configuração definida no projeto.

Não é necessário criar um `frontend/.env` para configurar a conexão com o PocketBase. O frontend se comunica com a API Express, enquanto o backend realiza as operações de persistência e autenticação no PocketBase.

Não exponha credenciais administrativas, senhas ou segredos no frontend nem em variáveis com prefixo `VITE_`.

O arquivo `backend/.env` deve permanecer fora do controle de versão.

## Inicialização do PocketBase

Para iniciar o PocketBase manualmente durante o desenvolvimento, abra um terminal na raiz do projeto e execute:

```powershell
cd pocketbase
.\pocketbase.exe serve --http=127.0.0.1:8090
```

O servidor ficará disponível em:

```text
http://127.0.0.1:8090
```

O painel administrativo pode ser acessado pelo endereço:

[http://127.0.0.1:8090/_/](http://127.0.0.1:8090/_/)

No primeiro acesso, configure a conta de superusuário. As credenciais devem permanecer protegidas e fora do repositório.

**Importante:** mantenha o PocketBase em execução enquanto o backend precisar acessar seus serviços.

## Migrações

As migrações JavaScript ficam armazenadas em:

```text
pocketbase/
└── pb_migrations/
```

O PocketBase aplica automaticamente as migrações pendentes durante a inicialização.

Para aplicá-las manualmente, com o servidor parado, execute:

```powershell
cd pocketbase
.\pocketbase.exe migrate up
```

Para gerar uma migração a partir das alterações nas collections:

```powershell
.\pocketbase.exe migrate collections
```

As migrações devem ser mantidas no projeto e versionadas junto com o código-fonte, permitindo controlar e reproduzir as alterações na estrutura das collections.

## Execução da aplicação

A execução local envolve três componentes:

1. **PocketBase:** responsável pelo banco de dados, autenticação e armazenamento de arquivos.
2. **Backend Express:** responsável pela API, regras de negócio e comunicação com o PocketBase.
3. **Frontend React:** responsável pela interface e comunicação com a API do backend.

Durante o desenvolvimento, mantenha o PocketBase em execução e inicie o backend e o frontend utilizando os scripts definidos na raiz do projeto.

Na versão portátil para Windows, a inicialização é automatizada pelo lançador da aplicação, que executa os componentes necessários sem exigir que a pessoa usuária inicie cada serviço manualmente.

## Portas locais

| Componente            | Endereço                   |
| :-------------------- | :------------------------- |
| Frontend Vite         | `http://localhost:5173`    |
| Backend Express       | `http://localhost:3000`    |
| PocketBase            | `http://127.0.0.1:8090`    |
| Painel administrativo | `http://127.0.0.1:8090/_/` |

## Observações

- O PocketBase precisa estar disponível antes das operações do backend que dependem dele.
- Não execute duas instâncias do PocketBase utilizando simultaneamente o mesmo diretório `pb_data`.
- Preserve o diretório `pb_data` para manter o banco de dados e os arquivos da aplicação.
- Mantenha o arquivo `backend/.env` fora do controle de versão.
- Versione o diretório `pb_migrations` junto com o código-fonte.
- Em ambientes como GitHub Codespaces, os endereços e as configurações de rede devem respeitar as variáveis específicas desse ambiente.
- Antes de atualizar a aplicação ou modificar a estrutura das collections, mantenha uma cópia de segurança dos dados persistentes.
