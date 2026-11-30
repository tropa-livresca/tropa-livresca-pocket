# Tropa Livresca

Aplicação web de uma editora fictícia, desenvolvida como um monorepo que reúne frontend, backend, banco de dados, documentação e arquivos para geração de uma versão portátil para Windows.

## Estrutura do projeto

```text
tropa-livresca-pocket/
├── backend/
│   ├── src/
│   │   ├── api/
│   │   │   ├── admin/
│   │   │   ├── clients/
│   │   │   └── common/
│   │   ├── api.js
│   │   └── portable.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── admin/
│       ├── clients/
│       ├── common/
│       ├── App.jsx
│       ├── index.css
│       └── main.jsx
│
├── docs/
│   ├── api/
│   ├── backend-pocketbase/
│   ├── diagramas/
│   ├── manualUsuario/
│   ├── funcionalidades.md
│   ├── arquitetura.md
│   ├── deploy.md
│   ├── melhoriasPossiveis.md
│   ├── portabilidade.md
│   ├── instalacao.md
│   └── TCC - TropaLivresca.docx
├── TropaLivresca.ico
├── TropaLivresca.bat
├── package.json
├── package-lock.json
├── CONTRIBUTING
└── LICENSE
```

_Observação: os arquivos e diretórios de compilação e distribuição são gerados durante o processo de portabilidade. Nem todos precisam existir simultaneamente no ambiente de desenvolvimento._

## Tecnologias

- **Frontend:** React e Vite.
- **Backend:** Node.js e Express.
- **Banco de dados:** PocketBase, com SQLite embutido.
- **Autenticação:** PocketBase e JWT para autenticação administrativa.
- **Armazenamento:** sistema de arquivos gerenciado pelo PocketBase.
- **Envio de e-mails:** Nodemailer.

## Aplicação

- **`backend/src/api`:** reúne os endpoints da API, organizados por contexto, como administração, clientes e funcionalidades compartilhadas.
- **`backend/src/portable.js`:** prepara a inicialização do backend na versão empacotada.
- **`frontend/src`:** contém as interfaces da aplicação, organizadas entre as áreas administrativa, de clientes e componentes comuns.
- **`frontend/dist`:** armazena os arquivos estáticos gerados pela compilação do frontend.
- **`pocketbase`:** contém o executável, os dados persistidos, os hooks e as migrações do banco de dados.
- **`docs`:** reúne a documentação de instalação, arquitetura, autenticação, API, banco de dados e funcionalidades.

## Geração da versão portátil

O projeto possui arquivos específicos para preparar a distribuição portátil para Windows.

- **`backend/src/portable.js`:** prepara o carregamento das configurações e a inicialização do backend empacotado.
- **`backend/build/backend.cjs`:** arquivo intermediário gerado durante a preparação do backend.
- **`TropaLivresca.ico`:** ícone utilizado na geração do inicializador.
- **`TropaLivresca.bat`:** inicia os serviços necessários para executar a aplicação.
- **`Backend.exe`:** executável do backend, empacotado para dispensar a instalação do Node.js no computador de destino.
- **`TropaLivresca.exe`:** inicializador da aplicação, gerado a partir do arquivo BAT.

### Componentes da distribuição

A versão portátil reúne:

- Frontend compilado em `frontend/dist`.
- Backend empacotado em `Backend.exe`.
- Executável do PocketBase em `pocketbase/pocketbase.exe`.
- Banco de dados e arquivos persistidos em `pocketbase/pb_data`.
- Migrações em `pocketbase/pb_migrations`.
- Configurações externas em `backend/.env`.
- Arquivos de inicialização e encerramento.

O inicializador executa o PocketBase e o backend, disponibilizando a aplicação pelo navegador. Os caminhos são definidos de forma relativa à pasta da distribuição, permitindo executar o sistema a partir de diferentes diretórios ou unidades de armazenamento.

## Executar em desenvolvimento

Na raiz do projeto, instale as dependências:

```bash
npm install
```

Em seguida, inicie os serviços conforme os comandos definidos no `package.json`:

```bash
npm run dev
```

O ambiente de desenvolvimento utiliza o frontend, o backend e o PocketBase, executados em seus respectivos serviços.

Para consultar os procedimentos de configuração, inicialização e execução, acesse [docs/instalacao.md](docs/instalacao.md).

Para gerar a versão portátil, consulte [docs/portabilidade.md](docs/portabilidade.md).
