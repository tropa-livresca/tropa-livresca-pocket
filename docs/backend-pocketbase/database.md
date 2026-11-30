# Tropa Livresca — Dicionário de Dados

Este documento apresenta as tabelas da plataforma Tropa Livresca e seus respectivos campos, com tipo de dado, indicação de autoincremento, nulidade, chave estrangeira (FK), chave primária (PK) e descrição.

**Critérios utilizados**

- **Autoincremento:** os identificadores `varchar(15)` são gerados pelo PocketBase e não são autoincrementais.
- **Nulidade:** `Sim` indica que o campo aceita valores nulos; `Não` indica que o campo é obrigatório (`not null`).
- **PK:** indica a chave primária da tabela.
- **FK:** indica uma referência a outra tabela, conforme os relacionamentos definidos no esquema.
- **Descrições:** foram elaboradas com base na finalidade dos campos. Quando a finalidade exata não está especificada, a descrição é indicativa.

---

## 1. Tabela `users_profile`

Armazena os dados dos perfis de usuários, incluindo informações de cadastro, administração e dados associados à conta.

| Nome              | Tipo          | Autoincremento | Nulidade | FK  |  PK | Descrição                                                 |
| ----------------- | ------------- | -------------: | -------: | --- | --: | --------------------------------------------------------- |
| `id`              | `varchar(15)` |            Não |      Não | Não | Sim | Identificador único do perfil do usuário.                 |
| `email`           | `varchar`     |            Não |      Não | Não | Não | Endereço de e-mail do usuário. Campo obrigatório e único. |
| `emailVisibility` | `boolean`     |            Não |      Sim | Não | Não | Indica se o e-mail pode ser exibido publicamente.         |
| `verified`        | `boolean`     |            Não |      Sim | Não | Não | Indica se o endereço de e-mail foi verificado.            |
| `nome`            | `text`        |            Não |      Sim | Não | Não | Nome do usuário.                                          |
| `sobrenome`       | `text`        |            Não |      Sim | Não | Não | Sobrenome do usuário.                                     |
| `descricao`       | `text`        |            Não |      Sim | Não | Não | Descrição ou apresentação do perfil.                      |
| `redes_sociais`   | `json`        |            Não |      Sim | Não | Não | Dados das redes sociais associadas ao perfil.             |
| `is_admin`        | `boolean`     |            Não |      Sim | Não | Não | Indica se o usuário possui perfil administrativo.         |
| `senha_admin`     | `text`        |            Não |      Sim | Não | Não | Campo relacionado à senha de acesso administrativo.       |
| `primeiro_acesso` | `boolean`     |            Não |      Sim | Não | Não | Indica se o usuário está realizando o primeiro acesso.    |
| `is_master`       | `boolean`     |            Não |      Sim | Não | Não | Indica se o usuário possui nível de administrador master. |
| `dados_bancarios` | `json`        |            Não |      Sim | Não | Não | Armazena os dados bancários associados ao usuário.        |
| `imagem`          | `file`        |            Não |      Sim | Não | Não | Arquivo de imagem associado ao perfil do usuário.         |
| `telefone`        | `text`        |            Não |      Sim | Não | Não | Número de telefone do usuário.                            |
| `created`         | `timestamp`   |            Não |      Sim | Não | Não | Data e horário de criação do registro.                    |
| `updated`         | `timestamp`   |            Não |      Sim | Não | Não | Data e horário da última atualização do registro.         |

## 2. Tabela `avaliacoes`

Armazena as avaliações relacionadas aos livros e aos usuários que as realizaram.

| Nome                 | Tipo          | Autoincremento | Nulidade | FK                 |  PK | Descrição                                     |
| -------------------- | ------------- | -------------: | -------: | ------------------ | --: | --------------------------------------------- |
| `id`                 | `varchar(15)` |            Não |      Não | Não                | Sim | Identificador único da avaliação.             |
| `data_criacao`       | `date`        |            Não |      Não | Não                | Não | Data de criação da avaliação.                 |
| `qtd_estrelas`       | `decimal`     |            Não |      Sim | Não                | Não | Quantidade de estrelas atribuída à avaliação. |
| `fk_livros_id`       | `varchar(15)` |            Não |      Sim | `livros.id`        | Não | Identifica o livro relacionado à avaliação.   |
| `fk_user_profile_id` | `varchar(15)` |            Não |      Sim | `users_profile.id` | Não | Identifica o usuário relacionado à avaliação. |

## 3. Tabela `enderecos`

Armazena os endereços cadastrados pelos usuários.

| Nome                 | Tipo          | Autoincremento | Nulidade | FK                 |  PK | Descrição                                         |
| -------------------- | ------------- | -------------: | -------: | ------------------ | --: | ------------------------------------------------- |
| `id`                 | `varchar(15)` |            Não |      Não | Não                | Sim | Identificador único do endereço.                  |
| `estado`             | `text`        |            Não |      Não | Não                | Não | Estado do endereço.                               |
| `bairro`             | `text`        |            Não |      Não | Não                | Não | Bairro do endereço.                               |
| `rua`                | `text`        |            Não |      Não | Não                | Não | Nome da rua ou logradouro.                        |
| `num`                | `decimal`     |            Não |      Não | Não                | Não | Número do endereço.                               |
| `cep`                | `text`        |            Não |      Não | Não                | Não | Código de Endereçamento Postal.                   |
| `cidade`             | `text`        |            Não |      Não | Não                | Não | Cidade do endereço.                               |
| `complemento`        | `text`        |            Não |      Sim | Não                | Não | Complemento do endereço, quando houver.           |
| `pais`               | `text`        |            Não |      Sim | Não                | Não | País do endereço.                                 |
| `ativo`              | `boolean`     |            Não |      Sim | Não                | Não | Indica se o endereço está ativo.                  |
| `principal`          | `boolean`     |            Não |      Sim | Não                | Não | Indica se o endereço está marcado como principal. |
| `fk_user_profile_id` | `varchar(15)` |            Não |      Sim | `users_profile.id` | Não | Identifica o usuário proprietário do endereço.    |

## 4. Tabela `itens_venda`

Armazena os livros, as quantidades e os valores que compõem cada venda.

| Nome                 | Tipo          | Autoincremento | Nulidade | FK          |  PK | Descrição                                              |
| -------------------- | ------------- | -------------: | -------: | ----------- | --: | ------------------------------------------------------ |
| `id`                 | `varchar(15)` |            Não |      Não | Não         | Sim | Identificador único do item da venda.                  |
| `qtd`                | `decimal`     |            Não |      Não | Não         | Não | Quantidade do livro no item da venda.                  |
| `subtotal`           | `decimal`     |            Não |      Não | Não         | Não | Valor total do item, considerando a quantidade.        |
| `fisico`             | `boolean`     |            Não |      Sim | Não         | Não | Indica se o item corresponde à versão física do livro. |
| `preco_unitario`     | `decimal`     |            Não |      Não | Não         | Não | Preço de uma unidade do livro.                         |
| `fk_livros_itens_id` | `varchar(15)` |            Não |      Não | `livros.id` | Não | Identifica o livro incluído no item da venda.          |
| `fk_vendas_id`       | `varchar(15)` |            Não |      Não | `vendas.id` | Não | Identifica a venda à qual o item pertence.             |

## 5. Tabela `livros`

Armazena as informações dos livros cadastrados na plataforma, incluindo dados editoriais, preços, arquivos e vínculo com o usuário responsável.

| Nome                     | Tipo          | Autoincremento | Nulidade | FK                 |  PK | Descrição                                                            |
| ------------------------ | ------------- | -------------: | -------: | ------------------ | --: | -------------------------------------------------------------------- |
| `id`                     | `varchar(15)` |            Não |      Não | Não                | Sim | Identificador único do livro.                                        |
| `direitos_de_publicacao` | `boolean`     |            Não |      Sim | Não                | Não | Indica a declaração relacionada aos direitos de publicação do livro. |
| `data_de_publicacao`     | `date`        |            Não |      Não | Não                | Não | Data de publicação do livro.                                         |
| `preco_digital`          | `decimal`     |            Não |      Não | Não                | Não | Preço de venda da versão digital.                                    |
| `preco_fisico`           | `decimal`     |            Não |      Não | Não                | Não | Preço de venda da versão física.                                     |
| `titulo`                 | `text`        |            Não |      Não | Não                | Não | Título do livro.                                                     |
| `subtitulo`              | `text`        |            Não |      Não | Não                | Não | Subtítulo do livro.                                                  |
| `descricao`              | `text`        |            Não |      Não | Não                | Não | Descrição ou sinopse do livro.                                       |
| `ativo`                  | `boolean`     |            Não |      Sim | Não                | Não | Indica se o cadastro do livro está ativo.                            |
| `estado`                 | `text`        |            Não |      Não | Não                | Não | Estado ou situação atual do livro na plataforma.                     |
| `idioma`                 | `text`        |            Não |      Não | Não                | Não | Idioma em que o livro foi escrito.                                   |
| `colaboradores`          | `json`        |            Não |      Sim | Não                | Não | Dados dos colaboradores associados à produção do livro.              |
| `categoria`              | `text`        |            Não |      Sim | Não                | Não | Categoria ou gênero literário do livro.                              |
| `ISBN`                   | `text`        |            Não |      Sim | Não                | Não | Número ISBN (International Standard Book Number) do livro.           |
| `numero_paginas`         | `decimal`     |            Não |      Sim | Não                | Não | Quantidade de páginas do livro.                                      |
| `manuscrito`             | `file`        |            Não |      Sim | Não                | Não | Arquivo do manuscrito do livro.                                      |
| `capa_frente`            | `file`        |            Não |      Sim | Não                | Não | Arquivo da capa frontal do livro.                                    |
| `capa_verso`             | `file`        |            Não |      Sim | Não                | Não | Arquivo da capa traseira do livro.                                   |
| `fk_user_profile_id`     | `varchar(15)` |            Não |      Sim | `users_profile.id` | Não | Identifica o usuário responsável pelo cadastro do livro.             |

## 6. Tabela `movimentacoes_financeiras`

Registra as movimentações financeiras associadas aos usuários e, quando aplicável, às vendas.

| Nome                 | Tipo          | Autoincremento | Nulidade | FK                 |  PK | Descrição                                                     |
| -------------------- | ------------- | -------------: | -------: | ------------------ | --: | ------------------------------------------------------------- |
| `id`                 | `varchar(15)` |            Não |      Não | Não                | Sim | Identificador único da movimentação financeira.               |
| `data`               | `date`        |            Não |      Não | Não                | Não | Data da movimentação financeira.                              |
| `tipo`               | `text`        |            Não |      Não | Não                | Não | Tipo da movimentação, como entrada ou saída.                  |
| `valor`              | `decimal`     |            Não |      Não | Não                | Não | Valor financeiro movimentado.                                 |
| `descricao`          | `text`        |            Não |      Não | Não                | Não | Descrição da movimentação.                                    |
| `status`             | `text`        |            Não |      Não | Não                | Não | Situação atual da movimentação.                               |
| `fk_vendas_id`       | `varchar(15)` |            Não |      Sim | `vendas.id`        | Não | Identifica a venda relacionada à movimentação, quando houver. |
| `dados_bancarios`    | `json`        |            Não |      Sim | Não                | Não | Dados bancários associados à movimentação, quando aplicáveis. |
| `fk_user_profile_id` | `varchar(15)` |            Não |      Sim | `users_profile.id` | Não | Identifica o usuário ao qual a movimentação está vinculada.   |

## 7. Tabela `revisoes`

Armazena os registros de revisão dos livros, incluindo apontamentos, arquivos e identificação dos usuários envolvidos.

| Nome                 | Tipo          | Autoincremento | Nulidade | FK                 |  PK | Descrição                                             |
| -------------------- | ------------- | -------------: | -------: | ------------------ | --: | ----------------------------------------------------- |
| `id`                 | `varchar(15)` |            Não |      Não | Não                | Sim | Identificador único da revisão.                       |
| `apontamento`        | `text`        |            Não |      Sim | Não                | Não | Apontamentos ou observações feitos durante a revisão. |
| `nome`               | `text`        |            Não |      Sim | Não                | Não | Nome associado ao registro de revisão.                |
| `completado`         | `boolean`     |            Não |      Sim | Não                | Não | Indica se a revisão foi concluída.                    |
| `fk_livro_id`        | `varchar(15)` |            Não |      Não | `livros.id`        | Não | Identifica o livro que está sendo revisado.           |
| `fk_user_profile_id` | `varchar(15)` |            Não |      Sim | `users_profile.id` | Não | Identifica o usuário associado à revisão.             |
| `arquivo`            | `file`        |            Não |      Sim | Não                | Não | Arquivo associado ao registro de revisão.             |
| `fk_autor_id`        | `varchar(15)` |            Não |      Não | `users_profile.id` | Não | Identifica o autor relacionado à revisão.             |
| `data_criacao`       | `timestamp`   |            Não |      Sim | Não                | Não | Data e horário de criação do registro de revisão.     |

## 8. Tabela `vendas`

Armazena os dados gerais das vendas realizadas na plataforma, incluindo informações de pagamento, entrega e usuário relacionado.

| Nome                 | Tipo          | Autoincremento | Nulidade | FK                 |                                                 PK | Descrição                                       |
| -------------------- | ------------- | -------------: | -------: | ------------------ | -------------------------------------------------: | ----------------------------------------------- |
| `id`                 | `varchar(15)` |            Não |      Não | Não                |                                                Sim | Identificador único da venda.                   |
| `data`               | `date`        |            Não |      Não | Não                |                                                Não | Data da venda.                                  |
| `total`              | `decimal`     |            Não |      Não | Não                |                              Valor total da venda. | Valor Total da Venda                            |
| `status_pagamento`   | `text`        |            Não |      Não | Não                |                    Situação do pagamento da venda. | Status do Pagamento                             |
| `endereco_entrega`   | `json`        |            Não |      Sim | Não                | Dados do endereço de entrega registrados na venda. | Endereço de Entrega                             |
| `status_entrega`     | `text`        |            Não |      Não | Não                |                      Situação da entrega da venda. | Status da Entrega                               |
| `fk_user_profile_id` | `varchar(15)` |            Não |      Sim | `users_profile.id` |                                                Não | Identifica o usuário associado à venda.         |
| `forma_pagamento`    | `text`        |            Não |      Sim | Não                |                                                Não | Forma de pagamento escolhida para a venda.      |
| `modalidade_entrega` | `text`        |            Não |      Sim | Não                |                                                Não | Modalidade de entrega selecionada para a venda. |

---

## Relacionamentos entre as tabelas

| Tabela de origem            | Campo FK             | Tabela de destino | Campo referenciado |
| --------------------------- | -------------------- | ----------------- | ------------------ |
| `avaliacoes`                | `fk_livros_id`       | `livros`          | `id`               |
| `avaliacoes`                | `fk_user_profile_id` | `users_profile`   | `id`               |
| `enderecos`                 | `fk_user_profile_id` | `users_profile`   | `id`               |
| `itens_venda`               | `fk_livros_itens_id` | `livros`          | `id`               |
| `itens_venda`               | `fk_vendas_id`       | `vendas`          | `id`               |
| `livros`                    | `fk_user_profile_id` | `users_profile`   | `id`               |
| `movimentacoes_financeiras` | `fk_vendas_id`       | `vendas`          | `id`               |
| `movimentacoes_financeiras` | `fk_user_profile_id` | `users_profile`   | `id`               |
| `revisoes`                  | `fk_livro_id`        | `livros`          | `id`               |
| `revisoes`                  | `fk_user_profile_id` | `users_profile`   | `id`               |
| `revisoes`                  | `fk_autor_id`        | `users_profile`   | `id`               |
| `vendas`                    | `fk_user_profile_id` | `users_profile`   | `id`               |

## Observações

1. Os campos `id` são chaves primárias (`PK`) do tipo `varchar(15)`, geradas pelo PocketBase e não autoincrementais.
2. Os campos iniciados por `fk_` foram identificados como chaves estrangeiras (`FK`) conforme os relacionamentos definidos no esquema.
3. A coluna **Nulidade** indica se o campo aceita valores nulos, conforme a configuração apresentada no esquema.
4. Os campos `file` representam arquivos armazenados pelo PocketBase.
5. Os campos `json` armazenam dados estruturados em formato JSON.
6. Os campos `created`, `updated` e `data_criacao` representam informações temporais. Os dois primeiros são campos de sistema do PocketBase; `data_criacao` em `revisoes` é preenchido automaticamente.
7. Os campos `forma_pagamento` e `modalidade_entrega` pertencem à tabela `vendas` e aceitam valores nulos.
8. A tabela `livros` possui relacionamento com `users_profile` por meio de `fk_user_profile_id`.
9. A indicação de nulidade representa a configuração do esquema, não necessariamente a obrigatoriedade de preenchimento imposta pela lógica da aplicação.
10. As descrições são documentais e não substituem as regras de validação, permissões ou configurações existentes nas coleções do PocketBase.
