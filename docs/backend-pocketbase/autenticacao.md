# Autenticação

O PocketBase disponibiliza collections de autenticação nativas, com recursos de cadastro, login, renovação de sessão e autenticação por provedores OAuth2.

## Fluxo principal

1. A pessoa realiza o cadastro ou login pela interface da aplicação.
2. O frontend encaminha as credenciais ao backend Express, que intermedeia a comunicação com o PocketBase.
3. O PocketBase valida as credenciais e retorna os dados de autenticação e o token de sessão.
4. O backend utiliza o token de autenticação nas operações protegidas realizadas junto ao PocketBase.
5. As regras de acesso das collections verificam a identidade autenticada e as permissões aplicáveis.
6. A sessão pode ser renovada ou encerrada por meio do SDK ou da API REST do PocketBase.

## Perfil e privilégios

Quando uma conta é criada na collection de autenticação, o hook `main.pb.js` executa a criação do registro correspondente em `users_profile`.

Os principais campos utilizados no controle de acesso são:

- `is_admin`: indica se a pessoa possui acesso administrativo.
- `is_master`: identifica a conta administrativa com privilégios adicionais.
- `primeiro_acesso`: indica se a pessoa precisa concluir as etapas do primeiro acesso.
- `auth_user`: relação entre o perfil e a collection nativa de autenticação, caso esse campo esteja configurado no projeto.

O frontend não deve considerar valores enviados pela própria pessoa como comprovação de privilégios. As permissões devem ser verificadas no backend e nas regras de acesso do PocketBase.

## Regras das collections

As regras `listRule`, `viewRule`, `createRule`, `updateRule` e `deleteRule` controlam as operações permitidas em cada collection.

As regras devem ser configuradas conforme a finalidade dos dados e a estrutura das relações existentes.

Exemplos de critérios de autorização:

- **Dados públicos:** permitir a leitura apenas das informações destinadas à consulta pública.
- **Perfil próprio:** permitir o acesso somente ao registro associado à conta autenticada.
- **Administração:** permitir operações administrativas somente a contas com privilégios autorizados.
- **Dados privados:** restringir a consulta e a alteração ao proprietário ou às contas autorizadas.

As expressões utilizadas devem corresponder aos campos e relacionamentos efetivamente configurados no PocketBase e ser testadas para cada operação antes da publicação.

## OAuth2

A autenticação OAuth2 pode ser configurada no painel administrativo do PocketBase, em **Settings > Auth providers**.

Para habilitar um provedor externo, é necessário configurar suas credenciais, as URLs autorizadas e os endereços de callback correspondentes.

Os campos adicionais do usuário, como `nome`, `sobrenome` e `telefone`, devem estar configurados na collection de autenticação.

## Segurança

- Utilize HTTPS em produção.
- Restrinja o acesso à conta de superusuário.
- Nunca exponha credenciais ou tokens de superusuário no frontend.
- Mantenha regras de acesso adequadas em todas as collections.
- Configure o CORS e as origens permitidas no servidor.
- Valide a identidade e os privilégios das pessoas usuárias no backend.
- Armazene os tokens de sessão de maneira segura.
- Faça backup do diretório `pb_data` antes de atualizar o PocketBase.
