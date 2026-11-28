# Deploy

O PocketBase pode ser executado como um único binário que disponibiliza a API, o banco de dados SQLite, o armazenamento de arquivos e o painel administrativo.

Na Tropa Livresca, o deploy contempla o frontend React, o backend Express e o PocketBase, responsável pela autenticação, persistência e armazenamento de arquivos.

## Arquitetura recomendada

- **Frontend:** hospedagem na Vercel.
- **Backend:** servidor Node.js com Express.
- **PocketBase:** servidor com persistência de disco.
- **Banco de dados:** SQLite, gerenciado internamente pelo PocketBase.
- **Dados e arquivos:** diretório `pb_data`.
- **Migrações:** diretório `pb_migrations`.
- **Hooks:** diretório `pb_hooks`.

## Preparação

Antes do deploy:

1. Atualize e teste todas as migrações em ambiente local.
2. Configure e valide as regras de acesso das collections.
3. Configure os provedores OAuth2, quando utilizados, e suas URLs autorizadas.
4. Defina as origens permitidas no CORS.
5. Configure as variáveis de ambiente do frontend e do backend.
6. Ajuste as URLs públicas de comunicação entre frontend, backend e PocketBase.
7. Faça backup do diretório `pb_data`.
8. Garanta que os diretórios de dados e arquivos possuam armazenamento persistente no provedor de hospedagem.

Não utilize armazenamento efêmero para `pb_data`, pois isso pode ocasionar a perda dos registros, arquivos enviados e demais informações persistidas após reinicializações ou substituições da instância.

## Execução em produção

No servidor responsável pelo PocketBase, mantenha o executável e os diretórios necessários:

```text
pocketbase/
├── pocketbase
├── pb_data/
├── pb_hooks/
└── pb_migrations/
```

Execute o PocketBase com:

```bash
./pocketbase serve --http=0.0.0.0:8090
```

O backend Express deve ser iniciado separadamente, com suas respectivas dependências e variáveis de ambiente.

Configure um reverse proxy com HTTPS para encaminhar as requisições aos serviços correspondentes. O frontend deve realizar suas requisições ao backend Express, que intermedeia o acesso ao PocketBase.

## Atualizações

Antes de atualizar os serviços:

1. Faça backup do diretório `pb_data`.
2. Consulte o changelog da nova versão do PocketBase.
3. Teste as alterações em uma cópia do ambiente de produção.
4. Verifique a compatibilidade das migrações e dos hooks.
5. Valide a autenticação, as regras de acesso, as operações da API e os uploads de arquivos.
6. Atualize os serviços e verifique seu funcionamento após a implantação.

## Persistência e manutenção

O diretório `pb_data` deve permanecer armazenado em volume persistente e possuir permissões adequadas de leitura e escrita para o processo do PocketBase.

Os backups devem contemplar o banco SQLite e os arquivos armazenados. Recomenda-se manter cópias periódicas em local separado do servidor de produção.
