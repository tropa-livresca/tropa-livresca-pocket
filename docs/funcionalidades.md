# Funcionalidades da Plataforma — Tropa Livresca

## 1. Visão geral

A Tropa Livresca é uma plataforma destinada à publicação, divulgação e comercialização de livros, permitindo que usuários atuem como autores e leitores.

A aplicação oferece recursos para autopublicação, revisão de manuscritos, consulta de livros e autores, compra de exemplares, gerenciamento de pedidos e acompanhamento de movimentações financeiras.

A plataforma possui três perfis de acesso:

- **Administrador:** responsável pelas atividades administrativas e operacionais da plataforma.
- **Administrador Master:** possui as permissões do Administrador e recursos adicionais de gerenciamento administrativo.
- **Autor/Leitor:** usuário que pode consultar e adquirir livros, publicar suas próprias obras e acompanhar suas atividades na plataforma.

## 2. Administrador

O Administrador é responsável pelo gerenciamento e acompanhamento das operações da plataforma.

### 2.1. Gerenciamento de usuários

- Consultar a listagem de usuários cadastrados.
- Consultar os dados de um usuário específico.
- Inativar funcionários.
- Promover usuários, conforme as permissões administrativas disponíveis.

### 2.2. Gerenciamento de livros

- Consultar os livros cadastrados na plataforma.
- Filtrar e consultar livros.
- Consultar os livros associados a um usuário.
- Acessar os dados de um livro específico.
- Alterar a situação de ativação de um livro.

### 2.3. Gerenciamento de autopublicações e revisões

- Consultar as solicitações de publicação.
- Consultar livros relacionados ao processo de revisão.
- Consultar revisões por livro, usuário ou identificador.
- Verificar a atribuição de revisores aos livros.
- Criar revisões.
- Atualizar revisões e seus manuscritos.
- Marcar revisões como concluídas.
- Aprovar a publicação de livros.
- Negar solicitações de publicação.
- Solicitar o recall de livros.

### 2.4. Gerenciamento de vendas e pedidos

- Consultar as vendas realizadas.
- Consultar os detalhes de uma venda.
- Consultar estatísticas de vendas.
- Consultar o histórico de vendas de um usuário.
- Consultar a quantidade de vendas de um livro.
- Autorizar a entrega de pedidos.
- Atualizar o status de entrega.

### 2.5. Gerenciamento financeiro

- Consultar as movimentações financeiras da editora.
- Consultar as movimentações financeiras dos autores.
- Consultar relatórios financeiros de autores.
- Autorizar depósitos relacionados às vendas.

### 2.6. Acesso administrativo

- Realizar login administrativo.
- Encerrar a sessão administrativa.
- Consultar os dados da sessão administrativa.
- Alterar a senha administrativa.
- Alterar a senha anterior, conforme o fluxo de autenticação implementado.

## 3. Administrador Master

O Administrador Master possui as funcionalidades disponíveis ao Administrador, além de permissões específicas para o gerenciamento administrativo da plataforma.

### 3.1. Funcionalidades herdadas

- Gerenciar usuários, livros, vendas e revisões.
- Acompanhar operações financeiras.
- Executar as demais atividades administrativas permitidas ao perfil de Administrador.

### 3.2. Gerenciamento administrativo

- Acessar a sessão exclusiva de Administrador Master.
- Executar operações de promoção de usuários, conforme as regras de autorização.
- Gerenciar níveis de acesso e atribuições administrativas disponibilizadas pelo sistema.

**Observação:** as operações exclusivas do Administrador Master devem respeitar as verificações de autorização implementadas no backend. A existência de uma rota específica de sessão Master não significa, por si só, que todas as operações administrativas sejam exclusivas desse perfil.

## 4. Autor/Leitor

O perfil Autor/Leitor reúne as funcionalidades destinadas aos usuários da plataforma. Um mesmo usuário pode consumir livros como leitor e publicar obras como autor.

### 4.1. Cadastro e autenticação

- Criar uma conta na plataforma.
- Realizar login.
- Encerrar a sessão.
- Atualizar e renovar a sessão de autenticação.
- Consultar os dados da sessão e do perfil.
- Solicitar a redefinição de senha.
- Acessar o fluxo de recuperação de senha.
- Alterar a senha da conta.

### 4.2. Gerenciamento de perfil

- Consultar os dados do próprio perfil.
- Atualizar informações pessoais.
- Enviar uma imagem de perfil.
- Remover a imagem de perfil.

### 4.3. Consulta de livros e autores

- Consultar os livros disponíveis na plataforma.
- Pesquisar e consultar informações de livros.
- Consultar informações de autores.
- Acessar os detalhes de um autor.
- Consultar o número de vendas de um livro.
- Consultar o resumo das avaliações de um livro.

### 4.4. Avaliação de livros

- Consultar uma avaliação específica.
- Salvar avaliações de livros.

### 4.5. Autopublicação

- Cadastrar livros para publicação.
- Enviar manuscritos e arquivos de capa.
- Atualizar os dados de livros em rascunho.
- Consultar os próprios livros.
- Consultar informações de revisão.
- Acompanhar o estado das solicitações de publicação.
- Atualizar o estado de um livro, conforme as regras permitidas.
- Excluir livros em rascunho.

### 4.6. Loja e compras

- Consultar os livros disponíveis para compra.
- Consultar os detalhes de um livro.
- Realizar vendas e registrar pedidos de compra.
- Atualizar a forma de pagamento de uma venda.
- Consultar os dados de uma venda.
- Calcular o frete e o prazo de entrega.
- Consultar o histórico de vendas e pedidos.
- Solicitar o cancelamento de um pedido.
- Acompanhar o status do pagamento.

### 4.7. Biblioteca pessoal

- Consultar os livros adquiridos e disponíveis na biblioteca pessoal.
- Verificar pedidos relacionados a livros digitais.
- Baixar livros digitais disponíveis.
- Solicitar o reenvio do e-mail relacionado aos livros digitais.

### 4.8. Gerenciamento de endereços

- Cadastrar endereços.
- Consultar os endereços cadastrados.
- Consultar um endereço específico.
- Consultar o endereço principal.
- Atualizar os dados de um endereço.
- Excluir um endereço.
- Definir o endereço principal.

### 4.9. Dados bancários e movimentações financeiras

- Cadastrar os dados de uma conta bancária.
- Consultar os dados bancários.
- Atualizar os dados da conta.
- Consultar as próprias movimentações financeiras.
- Solicitar saques dos valores disponíveis, conforme as regras da plataforma.

### 4.10. Suporte

- Enviar mensagens por e-mail à equipe de suporte.
- Informar o motivo do contato.
- Encaminhar dúvidas e solicitações à equipe responsável.

## 5. Regras de acesso e segurança

A plataforma utiliza autenticação e autorização no backend para controlar o acesso às funcionalidades.

As principais regras são:

- Funcionalidades que exigem autenticação devem ser acessadas por usuários com sessão válida.
- Operações administrativas devem respeitar as permissões do perfil administrativo.
- O Administrador Master possui verificações específicas de autorização.
- Cada usuário deve acessar e modificar somente os dados permitidos para sua conta.
- Operações de publicação, revisão, compra, entrega e movimentação financeira devem respeitar os estados e as regras definidos pela aplicação.
- O envio de arquivos é realizado por rotas específicas que utilizam middlewares de upload.

## 6. Principais fluxos da plataforma

### 6.1. Fluxo de autopublicação

1. O autor acessa a área de autopublicação.
2. Cadastra as informações da obra.
3. Envia os arquivos necessários.
4. Salva a obra como rascunho ou encaminha a solicitação, conforme as opções disponíveis.
5. A equipe administrativa realiza o acompanhamento e o processo de revisão.
6. A revisão pode ser concluída, e a publicação pode ser aprovada ou negada.
7. Após a aprovação e a conclusão das etapas necessárias, o livro pode ser disponibilizado na loja.

### 6.2. Fluxo de compra

1. O leitor consulta os livros disponíveis na loja.
2. Acessa os detalhes da obra desejada.
3. Realiza o processo de compra.
4. Informa ou seleciona os dados necessários para a entrega, quando aplicável.
5. A plataforma calcula o frete e o prazo de entrega, quando necessário.
6. O pedido é registrado e seu pagamento pode ser acompanhado.
7. O usuário consulta o histórico e os detalhes da compra.

### 6.3. Fluxo de revisão e publicação

1. A obra é encaminhada para revisão.
2. O responsável administrativo consulta a solicitação.
3. Um revisor é associado ao processo, conforme o fluxo implementado.
4. A revisão é criada e atualizada.
5. O processo é marcado como concluído.
6. A publicação pode ser aprovada, negada ou submetida a uma solicitação de recall.

### 6.4. Fluxo financeiro do autor

1. O autor cadastra seus dados bancários.
2. A plataforma registra as movimentações financeiras relacionadas às suas atividades.
3. O autor consulta seu histórico financeiro.
4. Quando disponível, solicita o saque dos valores.
5. A equipe administrativa acompanha e autoriza as operações financeiras que exigem intervenção administrativa.

## 7. Considerações finais

As funcionalidades descritas representam os recursos identificados na implementação da Tropa Livresca e nas rotas disponibilizadas pela aplicação.

A disponibilidade de cada operação depende das regras de negócio, das permissões do usuário e do estado dos registros envolvidos.

Este documento complementa a documentação técnica da plataforma, apresentando as funcionalidades sob a perspectiva de cada perfil de acesso, enquanto a documentação de rotas detalha os endpoints responsáveis por atender às operações do sistema.
