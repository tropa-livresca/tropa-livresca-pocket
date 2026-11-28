# Tropa Livresca — Manual de Geração dos Executáveis

Este manual reúne os pré-requisitos e os comandos necessários para gerar, configurar e testar a versão portátil da Tropa Livresca no Windows.

## 1. Pré-requisitos

Na máquina de desenvolvimento, é necessário possuir:

- Windows 64 bits.
- Node.js 20.12 ou superior.
- npm.
- Dependências do projeto instaladas.
- `esbuild` e `postject` instalados no projeto.
- Executável do PocketBase para Windows x64.
- Banco de dados e arquivos existentes em `pocketbase/pb_data`.

Abra o terminal na **raiz do projeto** (`tropa-livresca-pocket`).

Se as dependências ainda não estiverem instaladas, execute:

```bash
npm install
```

Se `esbuild` e `postject` ainda não estiverem disponíveis no workspace do backend, instale-os:

```bash
npm install -D esbuild postject -w backend
```

## 2. Gerar os executáveis

Execute os comandos abaixo, na ordem indicada, sempre a partir da raiz do projeto.

### Etapa 1 — Compilar o frontend

```bash
npm run build -w frontend
```

Essa etapa gera os arquivos estáticos da interface, utilizados pelo backend durante a execução da versão portátil.

### Etapa 2 — Agrupar o código do backend

```bash
npm run build:bundle -w backend
```

Essa etapa compila e agrupa o código do backend, preparando-o para o empacotamento.

### Etapa 3 — Gerar o `Backend.exe`

```bash
npm run build:exe -w backend
```

Essa etapa gera o executável do backend utilizando o runtime do Node.js incorporado.

### Etapa 4 — Gerar o inicializador `TropaLivresca.exe`

```bash
node build-launcher.cjs
```

Essa etapa gera o executável responsável pela inicialização coordenada da aplicação.

Ao concluir, os executáveis estarão nos seguintes caminhos:

```text
backend/build/Backend.exe
TropaLivresca.exe
```

## 3. Aplicar o ícone

Com `TropaLivresca.ico` e `rcedit-x64.exe` disponíveis na raiz do projeto, faça primeiro uma cópia de segurança do inicializador:

```powershell
Copy-Item ".\TropaLivresca.exe" ".\TropaLivresca-backup.exe"
```

Aplique o ícone:

```powershell
.\rcedit-x64.exe ".\TropaLivresca.exe" --set-icon ".\TropaLivresca.ico"
```

Após a aplicação do ícone, teste o executável. Mantenha a cópia de segurança até confirmar que ele inicia normalmente.

## 4. Testar a versão portátil

Antes de distribuir a aplicação, realize os seguintes testes:

1. Encerre qualquer execução anterior da aplicação.
2. Confirme que `backend/.env` está presente e configurado.
3. Confirme que `pocketbase/pb_data` contém os dados que serão utilizados.
4. Execute `TropaLivresca.exe` a partir da raiz do projeto.
5. Verifique se o navegador abre em `http://127.0.0.1:3000`.
6. Teste as funcionalidades necessárias para a apresentação.
7. Encerre a aplicação utilizando o mecanismo de encerramento disponibilizado pelo inicializador.

Faça também um teste com a pasta copiada para um pendrive ou outra unidade. Preserve a estrutura de diretórios.

**Importante:** não execute duas instâncias simultaneamente utilizando o mesmo diretório `pocketbase/pb_data`.

## 5. Recompilar após alterações

Quando houver modificações no projeto, execute as etapas de compilação correspondentes:

| Arquivo ou componente alterado | Comando necessário                                                              |
| :----------------------------- | :------------------------------------------------------------------------------ |
| Frontend                       | `npm run build -w frontend`                                                     |
| Backend                        | `npm run build:bundle -w backend` e, em seguida, `npm run build:exe -w backend` |
| `TropaLivresca.bat`            | `node build-launcher.cjs`                                                       |
| `launcher.cjs`                 | `node build-launcher.cjs`                                                       |
| Ícone                          | Reaplicar o comando do `rcedit-x64.exe`                                         |

Se houver alterações tanto no frontend quanto no backend, execute as respectivas compilações antes de gerar novamente o inicializador, quando necessário.

Alterações apenas no `backend/.env` ou nos dados do PocketBase não exigem recompilação. Basta reiniciar a aplicação.

## 6. Arquivos que devem acompanhar a versão de apresentação

A distribuição deve preservar, no mínimo, a seguinte estrutura:

```text
tropa-livresca-pocket/
├── TropaLivresca.exe
├── TropaLivresca.bat
├── backend/
│   ├── .env
│   └── build/
│       └── Backend.exe
├── frontend/
│   └── dist/
└── pocketbase/
    ├── pocketbase.exe
    └── pb_data/
```

Copie **todo o conteúdo** de `pocketbase/pb_data`, não apenas o arquivo `data.db`, pois o diretório também pode conter arquivos e outros dados necessários à aplicação.

O computador de apresentação não precisa ter Node.js instalado. Os executáveis gerados, o PocketBase, os dados persistentes, o frontend compilado, o arquivo `.env` e os demais arquivos necessários à inicialização devem estar presentes nos caminhos esperados pelo lançador.

**Atenção:** proteja o arquivo `backend/.env`, pois ele pode conter credenciais e segredos da aplicação.
